# T.R.A.C.K. — Fleet intelligence (React)

The React version of the T.R.A.C.K. front end: a landing page, sign in/up, and a fleet dashboard
(overview, vehicle metrics, live map, truck assignment, cargo tracking, admin).
The overview and map retain their sample designs and picture assets. Vehicle metrics
replays the supplied Seat Leon CSV for TRK-101. Truck assignments and device links
are saved in the backend database and appear across the dashboard. Other open
dashboard tabs refresh shared edits every five seconds. The map image and
telemetry readings remain unchanged by assignment and device edits.

## CSV replay

The prepared replay is included in `public/data/fleet-replay.json`. To regenerate it
from the original CSV, install NumPy for Python and run from the project root.

```powershell
py -3.11 -m pip install numpy
py -3.11 Demo/prepare_fleet_replay.py Demo/data/2017-07-10_Seat_Leon_KA_KA_Stau_aligned-v3.csv FortEnd-/public/data/fleet-replay.json
```

The script carries forward the latest available signal values, runs `Demo/rul.py`
on every input row, and stores roughly one frame per second for playback. The RUL
estimates are heuristic demonstrations. The displayed health index is a percentage
of the heuristic health score, not a percentage of remaining lifetime. The source
CSV has no ground-truth RUL labels or known total lifetime.
The baseline can flag low airflow during idling as a failure threshold. Its output
should not be treated as a validated prediction of vehicle failure.
Use the metrics page to pause, seek, restart, or change playback speed.

## Connect to the backend

If the database container has not been created yet, start it with Docker from PowerShell.

```powershell
docker run -d --name timescaledb -p 5432:5432 -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=hibernate_orm_test timescale/timescaledb-ha:pg16
```

If the container already exists, use `docker start timescaledb` instead.

1. To run the existing Quarkus application in `BackEnd`, use `./mvnw.cmd quarkus:dev`
   with Java 21.
   It requires the PostgreSQL database described in the backend README, including
   TimescaleDB and PostGIS. The frontend development server expects the backend
   at `http://localhost:8080`.
2. In `FortEnd-`, run `npm install` and `npm run dev`.
3. Open `#/overview` or `#/metrics` on the development server. The current dashboard
   uses the included sample data and replay.

## Run it

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Project layout

```
index.html              Vite entry page
public/assets/          Truck illustrations
src/
  main.jsx              Mounts <App /> into #app
  App.jsx               Hash router (#/home, #/overview, ...) and shared state
  data.js               Sample trucks, metrics, manifests
  styles.css            Global styles
  components/
    Layout.jsx          PublicNav (marketing pages) and DashFrame (sidebar + dashboard shell)
    ui.jsx              StatusPill, PageHead, Kpi, MetricCard, FleetLegend, SampleTag
    Charts.jsx          Map graphic, telemetry chart, delivery performance chart
    AssignmentTable.jsx Truck/device table used by Assign and Admin
    Icon.jsx, ProviderLogo.jsx
  pages/
    Landing, Auth, Overview, Metrics, MapPage, Assign, Cargo, Admin
```

## Routes

| URL         | Page              |
|-------------|-------------------|
| `#/home`    | Landing           |
| `#/signup`  | Create account    |
| `#/signin`  | Login             |
| `#/overview`| Fleet overview    |
| `#/metrics` | Vehicle metrics   |
| `#/map`     | Live fleet map    |
| `#/assign`  | Assign a truck    |
| `#/cargo`   | Cargo tracking    |
| `#/admin`   | Admin dashboard   |

Hash routing means the built `dist/` folder works on any static host, including GitHub Pages,
with no server rewrites.

## Role-based access

The frontend derives the session role from the organization email and restricts dashboard routes
and sidebar links. Emails at `@track.eg.co` are admins, emails at `@company.co` are fleet managers,
and other valid organization email domains are drivers. The login and sign-up screens do not expose
a role selector.

The login page uses `/api/auth/login` when implemented. Until the included backend authentication
scaffold is implemented, its 501/404 response is treated as the local demo-login fallback; this is
for UI development only and must not be considered secure.

Two frontend demo accounts are available while the backend is unavailable:

| Account | Password | Role |
| --- | --- | --- |
| `admin@track.eg.co` | `Admin123!` | Admin |
| `fleet.manager@company.co` | `Fleet123!` | Fleet manager |

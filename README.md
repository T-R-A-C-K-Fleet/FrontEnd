# T.R.A.C.K. — Fleet intelligence (React)

The React version of the T.R.A.C.K. front end: a landing page, sign in/up, and a fleet dashboard
(overview, vehicle metrics, live map, truck assignment, cargo tracking, admin).
It uses sample fleet data.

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

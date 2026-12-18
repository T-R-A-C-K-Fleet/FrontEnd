import { DashFrame } from '../components/Layout.jsx';
import { PageHead, FleetLegend } from '../components/ui.jsx';
import { MapGraphic } from '../components/Charts.jsx';

export default function MapPage() {
  return (
    <DashFrame active="map">
      <PageHead
        title="Live fleet map"
        subtitle="Monitor truck locations and trip status at a glance."
        right={<span className="tracked-count">●&nbsp; 32 trucks tracked</span>}
      />
      <section className="full-map">
        <MapGraphic />
        <div className="map-controls">
          <button aria-label="Zoom in">+</button>
          <button aria-label="Zoom out">−</button>
        </div>
      </section>
      <FleetLegend className="full-map-legend">
        <span className="map-source">Sample fleet data</span>
      </FleetLegend>
    </DashFrame>
  );
}

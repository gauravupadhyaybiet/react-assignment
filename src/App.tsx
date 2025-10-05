
import ArtworkTable from "./components/ArtworkTable";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Art Institute of Chicago - Artworks</h1>
      <p>
        Server-side pagination, PrimeReact DataTable, and persistent row
        selection across pages.
      </p>
      <ArtworkTable />
    </div>
  );
}


import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Paginator } from 'primereact/paginator';

interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

export default function ArtworkTable() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [selectedIds, setSelectedIds] = useState<Record<number, boolean>>({});
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const rows = 12;

  useEffect(() => {
    fetch(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rows}`)
      .then((res) => res.json())
      .then((data) => {
        setArtworks(data.data);
        setTotalRecords(data.pagination.total);
      });
  }, [page]);

  const onRowSelectToggle = (id: number) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onSelectAll = (checked: boolean) => {
    const pageIds: Record<number, boolean> = {};
    artworks.forEach((a) => (pageIds[a.id] = checked));
    setSelectedIds((prev) => ({ ...prev, ...pageIds }));
  };

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <strong>Selected Rows: {selectedCount}</strong>
        {selectedCount > 0 && (
          <Button
            label="Clear Selection"
            severity="danger"
            onClick={() => setSelectedIds({})}
            style={{ marginLeft: '1rem' }}
          />
        )}
      </div>

      <DataTable value={artworks} responsiveLayout="scroll">
        <Column
          header={
            <Checkbox
              onChange={(e) => onSelectAll(!!e.checked)}
              checked={artworks.every((a) => selectedIds[a.id])}
            />
          }
          body={(row) => (
            <Checkbox
              onChange={() => onRowSelectToggle(row.id)}
              checked={!!selectedIds[row.id]}
            />
          )}
          style={{ width: '3rem' }}
        />
        <Column field="title" header="Title" sortable />
        <Column field="place_of_origin" header="Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Year" />
        <Column field="date_end" header="End Year" />
      </DataTable>

      <Paginator
        first={(page - 1) * rows}
        rows={rows}
        totalRecords={totalRecords}
        onPageChange={(e) => setPage(e.page + 1)}
      />
    </div>
  );
}


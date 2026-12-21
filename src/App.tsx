import { useState, useEffect } from "react";
import { Column, Table } from "react-virtualized";
import { AutoSizer } from "react-virtualized-auto-sizer";
import "react-virtualized/styles.css";

interface Photo {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/photos");
      const data: Photo[] = await res.json();
      setPhotos(data);
    };

    fetchPhotos();
  }, []);

  return (
    <div style={{ height: 500 }}>
      <AutoSizer
        renderProp={(_) => (
          <Table
            width={800}
            height={500}
            headerHeight={40}
            rowHeight={60}
            rowCount={photos.length}
            rowGetter={({ index }) => photos[index]}
          >
            <Column label="ID" dataKey="id" width={80} />

            <Column label="Title" dataKey="title" width={300} />

            <Column
              label="Image"
              dataKey="thumbnailUrl"
              width={150}
              cellRenderer={({ rowData }) => (
                <img
                  src={rowData.thumbnailUrl}
                  alt={rowData.title}
                  width={50}
                  height={50}
                />
              )}
            />
          </Table>
        )}
      />
    </div>
  );
}

export default App;

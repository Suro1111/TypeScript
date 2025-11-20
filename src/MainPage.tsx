import { useState } from "react";
import { TrackDetail } from "./ui/TrackDetail/TrackDetail";
import { TracksList } from "./ui/TracksList/TracksList";
import type { TrackDetailsResource } from "./dal/api";

const MainPage = () => {
  const [selectedTrack, setSelectedTrack] =
    useState<TrackDetailsResource | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
      }}
    >
      <TracksList
        setSelectedTrack={setSelectedTrack}
        selectedTrackId={selectedTrackId}
        setSelectedTrackId={setSelectedTrackId}
      />
      <TrackDetail
        selectedTrack={selectedTrack}
        selectedTrackId={selectedTrackId}
      />
    </div>
  );
};

export default MainPage;

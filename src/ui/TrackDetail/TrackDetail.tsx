import type { TrackDetailsResource } from "../../dal/api";


type Props = {
  selectedTrack: TrackDetailsResource | null;
  selectedTrackId: string | null;
};

export const TrackDetail = ({ selectedTrack, selectedTrackId }: Props) => {
  return (
    <div>
      <h2>lyrics</h2>
      {!selectedTrack && selectedTrackId && "Loading..."}
      {selectedTrack &&
        selectedTrackId &&
        selectedTrack.id !== selectedTrackId &&
        "Loading"}
      {!selectedTrack && !selectedTrackId && "no Tracks"}
      {selectedTrack && (
        <div>
          <h3>{selectedTrack?.attributes?.title}</h3>
          <p>{selectedTrack?.attributes?.lyrics ?? "no lyrics"}</p>
        </div>
      )}
    </div>
  );
};

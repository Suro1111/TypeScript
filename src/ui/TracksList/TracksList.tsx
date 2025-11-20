import { useEffect, useState } from "react";
import { TrackItem } from "../TrackItem/TrackItem";
import {
  getTracks,
  type TrackDetailsResource,
  type TrackListItemAttributes,
} from "../../dal/api";

type Props = {
  setSelectedTrack: React.Dispatch<
    React.SetStateAction<TrackDetailsResource | null>
  >;
  selectedTrackId: string | null;
  setSelectedTrackId: React.Dispatch<React.SetStateAction<string | null>>;
};

export const TracksList = ({
  setSelectedTrack,
  selectedTrackId,
  setSelectedTrackId,
}: Props) => {
  const [tracks, setTracks] = useState<Array<TrackListItemAttributes> | null>(
    null
  );

  useEffect(() => {
    getTracks().then((json) => setTracks(json.data));
  }, []);

  if (tracks === null) {
    return <p>Loading...</p>;
  }
  if (tracks.length === 0) {
    return <p>No tracks</p>;
  }

  return (
    <div>
      <button
        onClick={() => {
          setSelectedTrackId(null);
          setSelectedTrack(null);
        }}
      >
        reset selected
      </button>
      <ul>
        {tracks.map((track) => (
          <TrackItem
            key={track.id}
            track={track}
            selectedTrackId={selectedTrackId}
            setSelectedTrackId={setSelectedTrackId}
            setSelectedTrack={setSelectedTrack}
          />
        ))}
      </ul>
    </div>
  );
};

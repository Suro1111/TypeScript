import {
  getTrack,
  type TrackDetailsResource,
  type TrackListItemAttributes,
} from "../../dal/api";

type Props = {
  selectedTrackId: string | null;
  setSelectedTrackId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedTrack: React.Dispatch<
    React.SetStateAction<TrackDetailsResource | null>
  >;
  track: TrackListItemAttributes;
};

export const TrackItem = ({
  track,
  selectedTrackId,
  setSelectedTrackId,
  setSelectedTrack,
}: Props) => {
  return (
    <li
      style={{
        border: selectedTrackId === track.id ? "1px solid orange" : "none",
      }}
    >
      <div
        onClick={() => {
          setSelectedTrackId(track.id);
          getTrack(track).then((json) => setSelectedTrack(json.data));
        }}
      >
        {track?.attributes?.title}
      </div>
      <audio src={track?.attributes?.attachments[0]?.url} controls></audio>
    </li>
  );
};

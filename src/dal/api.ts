type TrackAttachment = {
  url: string;
};

export type TrackDetailsResource = {
  id: string | null;
  attributes: {
    title: string;
    lyrics: string | null;
    attachments: Array<TrackAttachment>;
  };
};

export type TrackListItemAttributes = {
  id: string | null;
  attributes: {
    title: string;
    attachments: Array<TrackAttachment>;
  };
};

export const getTracks = () => {
  const promise = fetch(
    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks",
    {
      headers: {
        "api-key": "c457fa95-93da-47b3-8c21-9068acd24998",
      },
    }
  ).then((res) => res.json());
  return promise;
};

export const getTrack = (track: TrackListItemAttributes) => {
  const promise = fetch(
    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + track.id,
    {
      headers: {
        "api-key": "c457fa95-93da-47b3-8c21-9068acd24998",
      },
    }
  ).then((res) => res.json());
  return promise;
};

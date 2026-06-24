export type TuserLocation = {
  city: string;
  state: string;
};

export type TuserName = {
  title: string;
  first: string;
  last: string;
};

export type TuserPicture = {
  large: string;
  medium: string;
  thumbnail: string;
};
export type Tuser = {
  name: TuserName;
  location: TuserLocation;
  email: string;
  picture: TuserPicture;
};

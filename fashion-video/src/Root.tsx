import { Composition } from "remotion";
import { FashionEditorial } from "./FashionEditorial";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FashionEditorial"
        component={FashionEditorial}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

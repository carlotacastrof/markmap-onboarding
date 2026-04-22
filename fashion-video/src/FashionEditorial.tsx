import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FashionEditorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const imageScale = spring({ frame, fps, config: { damping: 80, stiffness: 40 }, durationInFrames: 60 });
  const scaleTo = interpolate(imageScale, [0, 1], [1.08, 1]);

  const textOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: "clamp" });
  const textY = interpolate(frame, [40, 70], [30, 0], { extrapolateRight: "clamp" });

  const lineWidth = interpolate(frame, [60, 100], [0, 120], { extrapolateRight: "clamp" });

  const subtitleOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateRight: "clamp" });
  const subtitleY = interpolate(frame, [80, 110], [20, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#f5f2ee", fontFamily: "Georgia, serif" }}>
      {/* Full-bleed image */}
      <AbsoluteFill
        style={{
          transform: `scale(${scaleTo})`,
          transformOrigin: "center center",
        }}
      >
        <img
          src={require("../public/model.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      </AbsoluteFill>

      {/* Gradient overlay at bottom */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 50%)",
        }}
      />

      {/* Text block */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "flex-start",
          padding: "0 64px 80px",
        }}
      >
        {/* Animated rule */}
        <div
          style={{
            width: lineWidth,
            height: 1,
            background: "rgba(255,255,255,0.7)",
            marginBottom: 24,
          }}
        />

        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            color: "#fff",
            fontSize: 52,
            fontWeight: 300,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            lineHeight: 1.1,
          }}
        >
          Noir
        </div>

        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            color: "rgba(255,255,255,0.65)",
            fontSize: 16,
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginTop: 12,
          }}
        >
          SS 2025 Collection
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

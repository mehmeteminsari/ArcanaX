import React, {useMemo} from 'react';
import {
  BackdropBlur,
  BlurMask,
  Canvas,
  Circle,
  Group,
  LinearGradient,
  RoundedRect,
  rect,
  rrect,
  useClock,
  vec,
} from '@shopify/react-native-skia';
import {useDerivedValue} from 'react-native-reanimated';

interface GlassCanvasProps {
  width: number;
  height: number;
  borderRadius?: number;
}

const GlassCanvas: React.FC<GlassCanvasProps> = ({
  width,
  height,
  borderRadius = 28,
}) => {
  const clock = useClock();

  const clipRRect = useMemo(
    () => rrect(rect(0, 0, width, height), borderRadius, borderRadius),
    [width, height, borderRadius],
  );

  const blobA = useDerivedValue(() => {
    const t = clock.value / 1400;
    return vec(
      width * 0.25 + Math.sin(t) * width * 0.18,
      height * 0.3 + Math.cos(t * 0.8) * height * 0.16,
    );
  }, [width, height]);

  const blobB = useDerivedValue(() => {
    const t = clock.value / 1800;
    return vec(
      width * 0.75 + Math.cos(t) * width * 0.16,
      height * 0.7 + Math.sin(t * 0.7) * height * 0.18,
    );
  }, [width, height]);

  const shimmerX = useDerivedValue(() => {
    const t = (clock.value % 3200) / 3200;
    return -width * 0.4 + t * width * 1.8;
  }, [width]);

  return (
    <Canvas style={{width, height}}>
      <Group>
        <Circle c={blobA} r={width * 0.32} color="#D4AF3766">
          <BlurMask blur={40} style="normal" />
        </Circle>
        <Circle c={blobB} r={width * 0.34} color="#5B2A8666">
          <BlurMask blur={45} style="normal" />
        </Circle>
      </Group>

      <Group clip={clipRRect}>
        <BackdropBlur blur={22} />

        <RoundedRect x={0} y={0} width={width} height={height} r={borderRadius}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={['#FFFFFF33', '#FFFFFF0D', '#00000022']}
          />
        </RoundedRect>

        <Group transform={[{rotate: 0.6}]}>
          <RoundedRect
            x={shimmerX}
            y={-height * 0.3}
            width={width * 0.25}
            height={height * 1.6}
            r={borderRadius}
            color="#FFFFFF22">
            <BlurMask blur={30} style="normal" />
          </RoundedRect>
        </Group>

        <RoundedRect
          x={1}
          y={1}
          width={width - 2}
          height={height - 2}
          r={borderRadius}
          style="stroke"
          strokeWidth={1.2}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height)}
            colors={['#FFFFFF80', '#FFFFFF05']}
          />
        </RoundedRect>
      </Group>
    </Canvas>
  );
};

export default React.memo(GlassCanvas);

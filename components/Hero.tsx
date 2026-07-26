import title from "@/public/title.png";
import video from "@/public/videos/hero.mp4";

export const Hero = () => {
  return (
    <section>
      <div>
        <h1>MacBook Pro</h1>
        <img src={{ title }} alt="MacBook title" />
      </div>
      <video src={{ video }} autoplay muted playsInline></video>
    </section>
  );
};

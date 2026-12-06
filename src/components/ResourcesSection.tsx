import { useState } from "react";
import { FileText, Play, BookOpen, Heart, Globe, Award, Headphones, X } from "lucide-react";

const resources = [
    {
    title: "Introductory Video",
    description: "Watch an eight-minute slide presentation.",
    icon: Play,
    url: "#video"
  },
  {
    title: "\"An Ultimate from Immanence\"",
    description: "Read the latest version of the journal article.",
    icon: BookOpen,
    url: "https://drive.google.com/file/d/1M2Kc9GLZWDJmpXlAOyyQ9h-qNlEe-tnY/view?usp=drive_link"
  },
  {
    title: "Audio Narration",
    description: "Listen to a reading of \"An Ultimate from Immanence.\"",
    icon: Headphones,
    url: "https://www.paper2audio.com/paper/An-Ultimate-from-Immanence-Lotus-Buddhism-Redefined-for-a-Secular-Worldview-Full-Text-1aa345ba-136a-4ce6-981d-8ea0d9db949c"
  },
  {
    title: "Secular Prayers",
    description: <>Consider traditional liturgical practices adapted for a secular worldview.</>,
    icon: Heart,
    url: "https://drive.google.com/file/d/1ixOBFVsgtR3TXvIBuMtoQQvQu1PrPR76/view?usp=drive_link"
  },
  {
    title: "A New Form of Secular Buddhism",
    description: "Explains how these teachings differ from others in the movement.",
    icon: BookOpen,
    url: "https://drive.google.com/file/d/1cb2xofZI_IoETYXoPyzAZAUNh1V1JQC7/view?usp=drive_link"
  },
  {
    title: "Grawemeyer Nomination",
    description: "Recommended for the 2027 Grawemeyer Award in Religion.",
    icon: Award,
    url: "https://drive.google.com/file/d/13UiGjXitxICfhJoHzKUo-LTWgTzaQOEn/view?usp=drive_link"
  },
  {
    title: "The Secular Buddhist Movement",
    description: "Explore the current state of Secular Buddhism as a whole.",
    icon: Globe,
    url: "https://secular-buddhism.vercel.app/"
  }
];
const ResourcesSection = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-20 px-6 bg-background/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-light text-neutral-900 text-center mb-4">
          Evaluate the Teachings
        </h2>
        <br />
        <div className="grid gap-6 md:grid-cols-2">
          {resources.map((resource, index) => {
            const isLastOdd = index === resources.length - 1 && resources.length % 2 !== 0;
            const cardClasses = `group flex items-start gap-4 p-6 rounded-lg bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-left ${
              isLastOdd ? "md:col-span-2 md:max-w-md md:mx-auto w-full" : ""
            }`;

            const cardContent = (
              <>
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <resource.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-neutral-900 mb-1 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="font-body text-sm text-neutral-900 leading-relaxed">
                    {resource.description}
                  </p>
                </div>
              </>
            );

            if (resource.url === "#video") {
              return (
                <button
                  key={resource.title}
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className={`${cardClasses} cursor-pointer`}
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <a
                key={resource.title}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                {cardContent}
              </a>
            );
          })}
        </div>
      </div>

      {/* Pop-up Video Player Modal */}
      {showVideo && (
        <div
          onClick={() => setShowVideo(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-lg bg-black shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setShowVideo(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              controls
              autoPlay
              playsInline
              className="w-full h-auto max-h-[85vh]"
            >
              <source src="/intro-en.mp4" type="video/mp4" />
              Your browser cannot play this video directly.
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResourcesSection;



import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import santaSleigh from "@/assets/santa-sleigh.png";
import xmasTree from "@/assets/xmas-tree.png";
import giftClosed from "@/assets/gift-closed.png";
import giftOpen from "@/assets/gift-open.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Christmas Surprise — Just for You" },
      { name: "description", content: "Open your personalized Christmas gift, delivered by Santa's sleigh." },
      { property: "og:title", content: "A Christmas Surprise" },
      { property: "og:description", content: "Open your personalized Christmas gift." },
    ],
  }),
  component: Index,
});

// Dictionary of GUID -> personalized message.
// Add real entries here (or wire up a backend later).
const GIFT_DICTIONARY: Record<string, string> = {
	"fa7c7037-2910-47af-b55e-894fe0432c28": "Anuj Dubey",
	"7968f50b-5d54-4eab-97b8-14f572ba6063": "Shriyans Jain",
	"0bef618a-8306-4190-bd14-6c47cf7c1959": "Pritish Mair",
	"baa3bb3e-e72d-4212-bc3f-aa75cb4cd98f": "Viraj Rane",
	"cef0e9f4-9edc-4695-8aee-bdbb4b07205b": "Vivek Palkar",
	"c3d9e3d7-0158-4c76-92c9-c78446f20b53": "Salim Ansari",
	"9ae9d5c2-f4d8-4d78-816e-1e64e8d53452": "Bhavik Bhanushali",
	"871463c2-6ce9-4fb0-b43e-3c218c5d3ae5": "Abhishek Avchite",
	"1455cd7a-6159-4db2-9250-4106b3c90f42": "Abhishek Sharma",
	"a6603691-3662-451c-98fa-4d0835b5da6a": "Saurav Sharma",
	"3338496b-55d3-4295-9700-5600728a32f2": "Sanmesh Palkar",
	"b5a367df-5c6e-4a27-962b-64834016fe31": "Ganesh ",
	"b7296ca9-7cc3-4da6-8c2f-953b8d614b7d": "Shweta Mehta",
	"4c1e731c-289e-4a1e-ae8a-b1e22cdefb6f": "Palak Nisar",
	"97e147bd-1d14-4591-b5b1-5b5b0386003d": "Saiprasad Khot",
	"5a9a655a-10f3-434e-af18-d865356480f5": "Chandraprakash Singh",
	"48d9f9dc-5041-446b-adfe-a856496fbf7b": "Anil Khetre",
	"702d4011-050b-41f8-8d9b-e4a6e2987fef": "Koustubh Moharir",
	"7de963e1-566b-431d-b903-74a84e576d1d": "Prasenjit Waghmare",
	"da80c6b5-b53d-49e8-9961-f05c4e7df622": "Ashutosh Sharma",
	"687ab21d-fb89-4bb0-b93e-d7500ec1baac": "Chetan Lalwani",
	"1b2a1c72-2405-47d0-81df-4ead4e972120": "Harsh Upadhyay",
	"02509cc9-f34f-473c-a018-3aae0755ff31": "Manan Bhatia",
	"f9992e94-96cd-479b-a2eb-25f891f87819": "Maseera Sayyed",
	"85eb7865-4e0e-49b4-acaa-0418ab57995f": "Rajshri Pandey",
	"bece23d6-c395-455e-9d55-1bf51d633909": "Vivek Bargude",
	"10b51e34-0bb8-4604-a26c-5252d25dc894": "Abhishek Mestry",
	"00fa700f-c5dc-4549-9d61-b178e3645780": "Anish Kumar",
	"34ed21a4-d361-4ad1-90c8-b238179e1913": "Manoj Choudhry",
	"aac586c5-61e6-401a-b5b7-4673a2a73378": "Savita Saw",
	"53355278-be00-4a88-87c2-50c8d6c61305": "Jay Dagha",
	"b86a0806-81fb-4afc-b6f0-e5dc55c1bfc2": "Anirudh Tiwari",
	"1cfd5f61-9b6a-4f4b-8e3b-e3231c896779": "Sharvin Dedhia",
	"3fbc35d7-3ac8-47ca-b55d-38c95d2c2b81": "Anuj Batwe",
	"8bce3d34-3a26-4f6b-8d2a-9595f1c69308": "Vishal Nair",
	"d16123ae-ef85-480a-884a-d922e9a98eb6": "Somesh Rokade",
	"a80d3519-e885-4030-b2a6-4923374ca231": "Ibrahim Ansari",
	"1285c8ed-c04d-4eb1-9c23-0c094a640a6f": "Imran Shaikh",
	"1c84c7d1-20c0-4d00-9526-3b0975cc5b69": "Hemant Pawaskar",
	"d39fd955-d395-4543-b361-66c131488e65": "Shubham Thakkar",
	"fb874e6a-32a6-4ca1-8b03-bd9825f3198c": "Vighnesh Raul",
	"7d859476-0dee-4573-801f-820edb65060e": "Dinesh Chaudhari",
	"539209fe-3776-4240-a8af-36226af0d37e": "Devender Prasad",
	"eb7128b0-7528-427a-845e-c0519a9f76bf": "Priyanka Kadam",
	"c39f4399-6f5b-4760-9e1e-8cb907cc680d": "Bhargav Bhupathi",
	"90aa210e-23fc-4d4b-9009-00f7b6b629cb": "Raunak Gupta",
	"86c45ae8-78e0-4967-a7af-44f7fdd85017": "Sourabh Yedage",
	"55698713-b1c9-4208-81c7-d4784eff7cac": "Shreya Chandwadkar",
	"a090faf5-213a-4b14-959d-12c12551aeda": "Nikhil Deore",
	"8aaaee13-409e-4081-aff0-d078b76db22d": "Advait Dongre",
	"d09f66b6-1405-44b8-b1f4-ca90905e38dd": "Chinmay Patil",
	"756e32a6-d166-407a-8ce2-0e41ddaae4de": "Ankit Singh",
	"2346de3b-fbd3-4303-af50-f82c6ecfbd4c": "Abhilash Parkhad",
	"97fc0af0-a079-4798-a614-319ce9a51732": "Shobhit Singh",
	"ccff31c7-9bf7-4577-8994-8341b79a311e": "Vishal Vincent",
	"18305d4b-0b55-4ff4-9cce-f2a153b055ed": "Abhijeet Sawale",
	"b7f8b714-4593-4134-a73f-d8f5c8ab5f1f": "Ankit Pandey",
	"8f943d7b-0063-4d67-8c43-b3552b08dde5": "Tushar Bhagat",
	"e29d6c5f-4ac4-4604-8658-340e4acaf888": "Nishchay Sharma",
	"69bf8e07-5b53-410c-a4e1-a42b6cd215e5": "Vinay Pathai",
	"45491db6-c1fa-4261-ae2f-4c5e90fb364d": "Vinay Modi",
	"0695a91c-a0e6-4a9d-ab2a-aca271193adb": "Mankrit Singh",
	"e3f1a14d-4330-41ea-8897-ef23ef1b35db": "Abhishek Rawat",
	"f06bc744-9e93-457f-83d3-e13f8e093a6d": "Prasad Bait",
	"4cd0134a-3966-4f33-8efd-13d7b79b57c3": "Royal Choudhary",
	"3693ca6f-baff-44c1-a67e-9c8cd847b2cf": "Chirag Shetty",
	"00058287-a94a-4ec3-ac9b-05643db4537b": "Pankaj Naik",
	"c05920a7-318c-47c6-9922-8da732cc5788": "Akash Jagtap",
	"46f56a51-e2fb-4e02-ac28-5da2196f7d34": "Nirav Raval",
	"17807270-aff0-447a-9267-d06784765a69": "Sukhesh ",
	"2afa8178-6559-4710-8905-5881529b4af8": "Neha Singh",
	"14a75ee9-8381-4915-886a-34d983222636": "Yash Gupta",
	"4873fed6-4c55-4bdc-9bbb-6b72676af8be": "Shruti Jadhav",
	"545b2d6b-709a-43a0-a282-c37a31ba4477": "Rushabh Nagda",
	"f8a544f5-2fd0-4215-a060-9ec59f9fcef6": "Iona Pereira",
	"66b07bc1-b2b7-4b78-9cd4-99d8d23c2ed8": "Vinay Nagrani",
	"22c74ef4-d313-4d2b-a522-63b42e90b6db": "Saikrishna Vallakatla",
	"ca0b43d0-04a8-492d-9008-abd21b2f8278": "Vineet Dabholkar",
	"191b56f9-e330-456e-8d5f-4a0e8a0bea9b": "Jacob Moulath",
	"434d3c61-a7d9-44c4-be77-587a250776b5": "Akash Ubale",
	"b5429c02-704f-4499-b80c-58ee444f81d8": "Amod Sathe",
	"5bcc3bc5-3308-4fbb-8580-4a77e3dc5506": "Pawan Kumar",
	"4e0c48ba-d7bf-4913-b973-e7c404bfde19": "Aarti Waghmare",
	"d0f31419-c898-4444-8e22-52db3d03c448": "Aniket Jaiswal",
	"5ddbe9f9-3273-48a3-89c6-980ccdc1ab0b": "Ankur Dubey",
	"34697365-609b-4432-b184-94af6ecaae1d": "Pratik Rathod",
	"baf03f9a-65c0-4d8c-9403-2fa0bacc401e": "Sumeet Sharma",
	"403348e8-9f37-45ee-a754-008156a0500a": "Vijendra Kumar",
	"80c95245-dd10-4f0a-bff5-db4b1a765bb8": "Tusha Kawale",
	"a7e10ef5-5d08-4dce-ac90-0f034b421b22": "Sangini Shetty",
	"f65d05d0-547c-4f0c-9912-23f52402340a": "Kalpesh ",
	"8c608be8-d0cb-4e79-8f85-bed03a5d0ae7": "Tanvi Prabhudesai",
	"3095424b-fb29-47eb-9eb8-3e38a8b3048f": "Vivek Saindane",
	"d494ecd9-5b00-49dd-9a86-b45431c3702e": "Laxmi Thakare",
	"51a30f5d-a7f4-4ea4-96fd-6df526f76699": "Abid Sheikh",
  demo: "You found the demo gift! 🎁 Try ?id=<your-guid> in the URL.",
};

// Optional wishlist per GUID. Keys use the same GUIDs as GIFT_DICTIONARY, so a
// giftee's wishlist appears with their name. GUIDs without an entry show no list.
// Sample data only: replace with real wishes.
const WISHLIST_DICTIONARY: Record<string, string[]> = {
  "d39fd955-d395-4543-b361-66c131488e65": [
    "A good pair of running shoes",
    "Dark chocolate (the 85% kind)",
  ],
  "fa7c7037-2910-47af-b55e-894fe0432c28": [
    "Noise-cancelling headphones",
    "A cricket bat",
  ],
  "7968f50b-5d54-4eab-97b8-14f572ba6063": [
    "A houseplant that is hard to kill",
    "Board games for two",
    "A nice notebook and fountain pen",
    "Gift card for a bookstore",
  ],
};

function Index() {
  const guid = useMemo(() => {
    if (typeof window === "undefined") return null;
    const p = new URLSearchParams(window.location.search);
    return p.get("id") ?? p.get("guid") ?? "demo";
  }, []);

  const message = guid ? GIFT_DICTIONARY[guid] : undefined;
  // hasOwn avoids picking up prototype keys such as "constructor".
  const wishlist =
    guid && Object.hasOwn(WISHLIST_DICTIONARY, guid) ? WISHLIST_DICTIONARY[guid] : undefined;

  const [stage, setStage] = useState<"sky" | "falling" | "opened">("sky");
  const sleighGiftRef = useRef<HTMLImageElement>(null);
  const [drop, setDrop] = useState<Record<string, string>>({});

  useEffect(() => {
    let raf = 0;
    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let released = false;

    // Release the gift when the one actually sitting in the sleigh crosses the
    // middle of the screen. We read its real on-screen position, so the falling
    // gift starts exactly where the sleigh's gift is (no pop / teleport).
    const tick = () => {
      const el = sleighGiftRef.current;
      if (el && !released) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        if (cx >= window.innerWidth * 0.5) {
          released = true;
          const cy = r.top + r.height / 2;
          const s1 = Math.min(2.2, Math.max(1.4, window.innerWidth / 420));
          setDrop({
            "--x0": `${cx}px`,
            "--y0": `${cy}px`,
            "--s0": `${el.offsetWidth / 140}`,
            "--tx": `${window.innerWidth / 2}px`,
            "--ty": `${window.innerHeight * 0.68}px`,
            "--s1": `${s1}`,
          });
          setStage("falling");
          openTimer = setTimeout(() => setStage("opened"), 2200);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (openTimer) clearTimeout(openTimer);
    };
  }, []);

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        size: 2 + Math.random() * 7,
        opacity: 0.3 + Math.random() * 0.7,
      })),
    [],
  );

  const trees = useMemo(
    () =>
      [
        { left: -4, bottom: 2, scale: 0.55, z: 1, blur: 1.5, opacity: 0.75 },
        { left: 82, bottom: 3, scale: 0.6, z: 1, blur: 1.5, opacity: 0.8 },
        { left: 12, bottom: -2, scale: 0.95, z: 2, blur: 0, opacity: 1 },
        { left: 68, bottom: -4, scale: 1.05, z: 2, blur: 0, opacity: 1 },
        { left: 38, bottom: -6, scale: 0.7, z: 2, blur: 0.4, opacity: 0.95 },
      ],
    [],
  );

  return (
    <div className="christmas-scene">
      {/* Stars */}
      <div className="stars" aria-hidden />
      <div className="moon" aria-hidden />
      <div className="aurora" aria-hidden />

      {/* Snow */}
      <div className="snow" aria-hidden>
        {snowflakes.map((s) => (
          <span
            key={s.id}
            className="flake"
            style={{
              left: `${s.left}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>

      {/* Ground / hills */}
      <div className="ground" aria-hidden>
        <div className="hill hill-a" />
        <div className="hill hill-b" />
        {trees.map((t, i) => (
          <img
            key={i}
            src={xmasTree}
            alt=""
            className="tree-img"
            style={{
              left: `${t.left}%`,
              bottom: `${t.bottom}vh`,
              transform: `scale(${t.scale})`,
              zIndex: t.z,
              filter: t.blur ? `blur(${t.blur}px) brightness(0.85)` : "none",
              opacity: t.opacity,
            }}
          />
        ))}
      </div>

      {/* Santa's sleigh */}
      <div className="sleigh-track" aria-hidden>
        <div className="sleigh-mover">
          <div className="sleigh-arc">
            <div className="sleigh-bob">
              <img src={santaSleigh} alt="Santa's sleigh" className="sleigh-img" />
              {stage === "sky" && (
                <img
                  ref={sleighGiftRef}
                  src={giftClosed}
                  alt=""
                  className="sleigh-gift"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Falling gift */}
      {stage !== "sky" && (
        <div
          style={drop as React.CSSProperties}
          className={`gift-wrap ${stage === "falling" ? "is-falling" : "is-opened"}`}
        >
         <div className="gift-fall">
          <div className="gift-bounce">
          <div className="gift">
            <div className="gift-glow" aria-hidden />
            <img src={giftClosed} alt="" className="gift-img gift-img-closed" />
            <img src={giftOpen} alt="" className="gift-img gift-img-open" />
          </div>
          </div>
         </div>
        </div>
      )}

      {stage !== "sky" && (
        <div className={stage === "opened" ? "is-opened" : ""}>
          {/* Postcard revealed from box */}
          <div className="postcard" role="status" aria-live="polite">
              <div className="postcard-inner">
                <div className="postmark">✦ North Pole Post ✦</div>
                {message ? (
				  <h1 className="postcard-title">You get to help Santa send a gift to:</h1>):
				(<h1 className="postcard-title-bad">You have been added to Santa's naughty list!</h1>)}
                {message ? (
                  <p className="postcard-message">{message}</p>
                ) : (
                  <p className="postcard-message-bad postcard-missing">
                    Don't try to be sneaky!
                  </p>
                )}
                {message && wishlist && wishlist.length > 0 && (
                  <div className="postcard-wishlist">
                    <p className="postcard-wishlist-title">Their wish list</p>
                    <ul>
                      {wishlist.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="postcard-signature">— With love, Santa</div>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}

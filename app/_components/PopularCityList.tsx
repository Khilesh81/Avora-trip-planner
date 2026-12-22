
"use client";

import React, { useEffect, useState } from "react";

import {
  Carousel,
  Card,
} from "@/components/ui/apple-cards-carousel";

// ==========================================
// TYPES
// ==========================================

interface Place {
  name: string;
  description?: string;
  src?: string;
}

type PlaceData = string | Place;

interface PlaceCardProps {
  place: PlaceData;
  city: string;
  index: number;
}

interface DummyContentProps {
  city: string;
  description: string;
  places: PlaceData[];
  bestTime: string;
  activities: string[];
  food: string[];
}

interface DestinationData {
  category: string;
  title: string;
  src: string;
  content: React.ReactNode;
}

// ==========================================
// PLACE CARD COMPONENT
// ==========================================

const PlaceCard = ({
  place,
  city,
  index,
}: PlaceCardProps) => {
  const [image, setImage] = useState<string | null>(
    typeof place === "string" ? null : place.src || null
  );

  const [loading, setLoading] = useState(!image);

  const placeName =
    typeof place === "string" ? place : place.name;

  const placeDescription =
    typeof place === "string"
      ? `Explore this beautiful attraction in ${city}.`
      : place.description || `Discover ${placeName} in ${city}.`;

  useEffect(() => {
    if (image) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchPlaceImage = async () => {
      try {
        setLoading(true);

        const searchUrl =
          `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=` +
          encodeURIComponent(`${placeName} ${city}`) +
          `&format=json&origin=*`;

        const searchResponse = await fetch(searchUrl, {
          signal: controller.signal,
        });

        if (!searchResponse.ok) {
          throw new Error("Wikipedia search failed");
        }

        const searchData = await searchResponse.json();

        const result = searchData.query?.search?.[0];

        if (!result?.title) return;

        const summaryUrl =
          `https://en.wikipedia.org/api/rest_v1/page/summary/` +
          encodeURIComponent(result.title);

        const response = await fetch(summaryUrl, {
          signal: controller.signal,
        });

        if (!response.ok) return;

        const data = await response.json();

        if (data.thumbnail?.source && !controller.signal.aborted) {
          setImage(data.thumbnail.source);
        }
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error(
            `Image loading error for ${placeName}:`,
            error
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPlaceImage();

    return () => controller.abort();
  }, [placeName, city, image]);

  return (
    <div className="group flex items-center gap-4 rounded-2xl bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-900">
      {/* Attraction Image */}

      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-200 sm:h-28 sm:w-32 dark:bg-neutral-800">
        {image ? (
          <img
            src={image}
            alt={placeName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImage(null)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-300 to-neutral-100 dark:from-neutral-700 dark:to-neutral-900">
            <span className="text-3xl">
              {loading ? "⏳" : "📍"}
            </span>
          </div>
        )}
      </div>

      {/* Attraction Details */}

      <div className="min-w-0 flex-1">
        <span className="text-xs font-semibold text-neutral-400">
          PLACE {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mt-1 text-base font-bold text-neutral-900 sm:text-lg dark:text-white">
          {placeName}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
          {placeDescription}
        </p>

        <div className="mt-2 text-xs font-medium text-neutral-500 transition-colors group-hover:text-blue-500">
          Discover destination →
        </div>
      </div>
    </div>
  );
};

// ==========================================
// DUMMY CONTENT COMPONENT
// ==========================================

const DummyContent = ({
  city,
  description,
  places = [],
  bestTime,
  activities = [],
  food = [],
}: DummyContentProps) => {
  return (
    <div className="space-y-6">

      {/* Destination Overview */}

      <div className="rounded-3xl bg-[#F5F5F7] p-6 md:p-14 dark:bg-neutral-800">
        <span className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Travel Destination
        </span>

        <h2 className="mb-5 mt-3 text-3xl font-bold md:text-5xl dark:text-white">
          Discover {city}
        </h2>

        <p className="text-base leading-relaxed text-neutral-600 md:text-lg dark:text-neutral-300">
          {description}
        </p>

        <div className="mt-8 rounded-2xl bg-white p-5 dark:bg-neutral-900">
          <div className="mb-2 flex items-center gap-3">
            <span className="text-2xl">🌤️</span>

            <h3 className="text-lg font-bold dark:text-white">
              Best Time to Visit
            </h3>
          </div>

          <p className="text-neutral-500 dark:text-neutral-400">
            {bestTime || "Depends on your travel preferences"}
          </p>
        </div>
      </div>

      {/* Famous Places */}

      <div className="rounded-3xl bg-[#F5F5F7] p-6 md:p-14 dark:bg-neutral-800">
        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
            Top Attractions
          </span>

          <h2 className="mt-3 text-2xl font-bold md:text-4xl dark:text-white">
            Places You Must Explore
          </h2>

          <p className="mt-3 text-neutral-500 dark:text-neutral-400">
            Discover the most beautiful attractions in {city}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {places.map((place, index) => (
            <PlaceCard
              key={`${city}-${index}`}
              place={place}
              city={city}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Activities */}

      <div className="rounded-3xl bg-[#F5F5F7] p-6 md:p-14 dark:bg-neutral-800">
        <span className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Experiences
        </span>

        <h2 className="mb-6 mt-3 text-2xl font-bold md:text-4xl dark:text-white">
          Things to Experience
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 dark:bg-neutral-900"
            >
              <span className="text-xl text-blue-500">✦</span>

              <p className="font-medium text-neutral-700 dark:text-neutral-200">
                {activity}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Local Food */}

      <div className="rounded-3xl bg-[#F5F5F7] p-6 md:p-14 dark:bg-neutral-800">
        <span className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Local Cuisine
        </span>

        <h2 className="mb-6 mt-3 text-2xl font-bold md:text-4xl dark:text-white">
          Local Food to Try
        </h2>

        <div className="flex flex-wrap gap-3">
          {food.map((item, index) => (
            <span
              key={index}
              className="rounded-full bg-white px-5 py-3 text-sm font-medium text-neutral-700 transition-shadow hover:shadow-md md:text-base dark:bg-neutral-900 dark:text-neutral-200"
            >
              🍽️ {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// DESTINATION DATA
// ==========================================

export const data: DestinationData[] = [
  {
    category: "Srinagar, India",
    title: "Explore Dal Lake, Gulmarg, Pahalgam, Sonamarg & Shankaracharya Temple",
    src: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=1200",
    content: (
      <DummyContent
        city="Srinagar"
        description="Discover the breathtaking beauty of Kashmir, surrounded by snow-capped mountains, beautiful lakes, gardens, and peaceful valleys."
        places={["Dal Lake", "Gulmarg", "Pahalgam", "Sonamarg", "Shankaracharya Temple"]}
        bestTime="March to October"
        activities={["Shikara Ride", "Gondola Ride", "Photography", "Houseboat Stay", "Trekking"]}
        food={["Rogan Josh", "Kahwa", "Wazwan", "Gushtaba", "Modur Pulao"]}
      />
    ),
  },
  {
    category: "Jaipur, India",
    title: "Explore Hawa Mahal, Amber Fort, City Palace, Jal Mahal & Nahargarh Fort",
    src: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200",
    content: (
      <DummyContent
        city="Jaipur"
        description="Experience the Pink City's royal heritage, magnificent forts, colorful markets, traditional architecture, and rich Rajasthani culture."
        places={["Hawa Mahal", "Amber Fort", "City Palace", "Jal Mahal", "Nahargarh Fort"]}
        bestTime="October to March"
        activities={["Heritage Walk", "Elephant Village Visit", "Shopping", "Fort Exploration", "Cultural Shows"]}
        food={["Dal Baati Churma", "Ghewar", "Pyaaz Kachori", "Laal Maas", "Gatte Ki Sabzi"]}
      />
    ),
  },
  {
    category: "Udaipur, India",
    title: "Explore Lake Pichola, City Palace, Fateh Sagar Lake, Sajjangarh & Jag Mandir",
    src: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200",
    content: (
      <DummyContent
        city="Udaipur"
        description="Explore the City of Lakes, famous for its royal palaces, romantic lakes, scenic Aravalli hills, and beautiful sunset views."
        places={["Lake Pichola", "City Palace", "Fateh Sagar Lake", "Sajjangarh Palace", "Jag Mandir"]}
        bestTime="October to March"
        activities={["Boat Ride", "Sunset Photography", "Palace Tours", "Rooftop Dining", "Shopping"]}
        food={["Dal Baati Churma", "Gatte Ki Sabzi", "Ker Sangri", "Mawa Kachori", "Mirchi Bada"]}
      />
    ),
  },
  {
    category: "Manali, India",
    title: "Explore Solang Valley, Rohtang Pass, Hidimba Temple, Old Manali & Atal Tunnel",
    src: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200",
    content: (
      <DummyContent
        city="Manali"
        description="Enjoy a beautiful Himalayan getaway featuring snow-covered mountains, pine forests, rivers, adventure sports, and peaceful villages."
        places={["Solang Valley", "Rohtang Pass", "Hidimba Temple", "Old Manali", "Atal Tunnel"]}
        bestTime="March to June and December to February"
        activities={["Paragliding", "Skiing", "River Rafting", "Trekking", "Snow Activities"]}
        food={["Siddu", "Dham", "Trout Fish", "Babru", "Himachali Thali"]}
      />
    ),
  },
  {
    category: "Goa, India",
    title: "Explore Baga Beach, Calangute, Fort Aguada, Anjuna Beach & Dudhsagar Falls",
    src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",
    content: (
      <DummyContent
        city="Goa"
        description="Experience India's tropical paradise with golden beaches, Portuguese architecture, vibrant nightlife, beautiful churches, and coastal scenery."
        places={["Baga Beach", "Calangute Beach", "Fort Aguada", "Anjuna Beach", "Dudhsagar Falls"]}
        bestTime="November to February"
        activities={["Water Sports", "Beach Hopping", "Scuba Diving", "Cruise Rides", "Nightlife"]}
        food={["Goan Fish Curry", "Prawn Balchao", "Bebinca", "Chicken Cafreal", "Vindaloo"]}
      />
    ),
  },
  {
    category: "Leh, India",
    title: "Explore Pangong Lake, Nubra Valley, Magnetic Hill, Leh Palace & Shanti Stupa",
    src: "https://images.unsplash.com/photo-1566837497312-7be4a6f4c2c6?w=1200",
    content: (
      <DummyContent
        city="Leh"
        description="Discover the dramatic landscapes of Ladakh, featuring high-altitude lakes, rugged mountains, Buddhist monasteries, and breathtaking valleys."
        places={["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Leh Palace", "Shanti Stupa"]}
        bestTime="May to September"
        activities={["Mountain Biking", "Camel Safari", "Photography", "Monastery Visits", "Road Trips"]}
        food={["Thukpa", "Momos", "Skyu", "Chhurpi", "Butter Tea"]}
      />
    ),
  },
  {
    category: "Agra, India",
    title: "Explore Taj Mahal, Agra Fort, Mehtab Bagh, Fatehpur Sikri & Itmad-ud-Daulah",
    src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200",
    content: (
      <DummyContent
        city="Agra"
        description="Explore India's Mughal heritage and admire magnificent monuments, historic architecture, marble craftsmanship, and beautiful gardens."
        places={["Taj Mahal", "Agra Fort", "Mehtab Bagh", "Fatehpur Sikri", "Itmad-ud-Daulah"]}
        bestTime="October to March"
        activities={["Heritage Tours", "Photography", "Historical Exploration", "Local Shopping", "Sunset Viewing"]}
        food={["Agra Petha", "Bedai Kachori", "Mughlai Cuisine", "Dalmoth", "Mughlai Paratha"]}
      />
    ),
  },
  {
    category: "Varanasi, India",
    title: "Explore Dashashwamedh Ghat, Assi Ghat, Kashi Vishwanath Temple & Sarnath",
    src: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200",
    content: (
      <DummyContent
        city="Varanasi"
        description="Experience one of the world's oldest living cities, known for its spiritual atmosphere, ancient temples, sacred Ganga ghats, and traditional culture."
        places={["Dashashwamedh Ghat", "Assi Ghat", "Kashi Vishwanath Temple", "Sarnath", "Manikarnika Ghat"]}
        bestTime="October to March"
        activities={["Ganga Aarti", "Boat Ride", "Temple Visits", "Heritage Walk", "Classical Music"]}
        food={["Banarasi Paan", "Tamatar Chaat", "Kachori Sabzi", "Malaiyyo", "Thandai"]}
      />
    ),
  },
  {
    category: "Mumbai, India",
    title: "Explore Gateway of India, Marine Drive, Elephanta Caves, Juhu Beach & Colaba",
    src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1200",
    content: (
      <DummyContent
        city="Mumbai"
        description="Discover India's city of dreams, featuring iconic landmarks, bustling markets, colonial architecture, vibrant beaches, and exciting city life."
        places={["Gateway of India", "Marine Drive", "Elephanta Caves", "Juhu Beach", "Colaba Causeway"]}
        bestTime="November to February"
        activities={["Street Food Tours", "Ferry Rides", "Shopping", "Marine Drive Walk", "Film City Tours"]}
        food={["Vada Pav", "Pav Bhaji", "Bombay Sandwich", "Misal Pav", "Bhel Puri"]}
      />
    ),
  },
  {
    category: "Munnar, India",
    title: "Explore Eravikulam National Park, Mattupetty Dam, Echo Point & Tea Gardens",
    src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200",
    content: (
      <DummyContent
        city="Munnar"
        description="Escape into Kerala's beautiful hill station, famous for endless tea plantations, misty mountains, waterfalls, wildlife, and peaceful green valleys."
        places={["Eravikulam National Park", "Mattupetty Dam", "Echo Point", "Tea Gardens", "Top Station"]}
        bestTime="September to March"
        activities={["Tea Plantation Tours", "Trekking", "Nature Photography", "Boating", "Wildlife Spotting"]}
        food={["Appam with Stew", "Puttu and Kadala Curry", "Kerala Sadya", "Malabar Parotta", "Fish Curry"]}
      />
    ),
  },
  {
    category: "Paris, France",
    title: "Explore Eiffel Tower, Louvre Museum, Notre-Dame, Montmartre & Arc de Triomphe",
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    content: (
      <DummyContent
        city="Paris"
        description="Discover the romantic capital of France, celebrated for its iconic architecture, world-famous museums, charming streets, art, fashion, and cafes."
        places={["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Montmartre", "Arc de Triomphe"]}
        bestTime="April to June and September to October"
        activities={["Seine River Cruise", "Museum Visits", "City Walks", "Shopping", "Cafe Hopping"]}
        food={["Croissants", "French Onion Soup", "Crème Brûlée", "Macarons", "Crêpes"]}
      />
    ),
  },
  {
    category: "Dubai, UAE",
    title: "Explore Burj Khalifa, Dubai Mall, Palm Jumeirah, Dubai Marina & Desert Safari",
    src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200",
    content: (
      <DummyContent
        city="Dubai"
        description="Experience a futuristic city combining luxury shopping, spectacular skyscrapers, golden deserts, beautiful beaches, and traditional Arabian culture."
        places={["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Dubai Marina", "Museum of the Future"]}
        bestTime="November to March"
        activities={["Desert Safari", "Dhow Cruise", "Skydiving", "Shopping", "Observation Deck Visits"]}
        food={["Shawarma", "Al Machboos", "Luqaimat", "Knafeh", "Hummus"]}
      />
    ),
  },
  {
    category: "Bali, Indonesia",
    title: "Explore Ubud, Tanah Lot, Uluwatu Temple, Nusa Penida & Tegallalang Rice Terraces",
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
    content: (
      <DummyContent
        city="Bali"
        description="Discover Indonesia's tropical island paradise, filled with lush rice terraces, ancient temples, beautiful beaches, waterfalls, and cultural experiences."
        places={["Ubud", "Tanah Lot", "Uluwatu Temple", "Nusa Penida", "Tegallalang Rice Terraces"]}
        bestTime="April to October"
        activities={["Surfing", "Temple Visits", "Snorkeling", "Waterfall Exploration", "Rice Terrace Walks"]}
        food={["Nasi Goreng", "Mie Goreng", "Satay", "Babi Guling", "Gado-Gado"]}
      />
    ),
  },
  {
    category: "Tokyo, Japan",
    title: "Explore Shibuya Crossing, Tokyo Tower, Senso-ji Temple, Shinjuku & Mount Fuji",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200",
    content: (
      <DummyContent
        city="Tokyo"
        description="Explore Japan's exciting capital, where futuristic skyscrapers, traditional temples, anime culture, shopping districts, and world-class cuisine meet."
        places={["Shibuya Crossing", "Tokyo Tower", "Senso-ji Temple", "Shinjuku", "Mount Fuji (Day Trip)"]}
        bestTime="March to May and September to November"
        activities={["Anime Shopping", "Temple Visits", "Cherry Blossom Viewing", "Street Food Tours", "City Exploration"]}
        food={["Sushi", "Ramen", "Tempura", "Takoyaki", "Mochi"]}
      />
    ),
  },
  {
    category: "London, UK",
    title: "Explore Big Ben, Tower Bridge, Buckingham Palace, London Eye & British Museum",
    src: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200",
    content: (
      <DummyContent
        city="London"
        description="Experience the historic capital of the United Kingdom, famous for royal landmarks, world-class museums, beautiful parks, theatres, and diverse culture."
        places={["Big Ben", "Tower Bridge", "Buckingham Palace", "London Eye", "British Museum"]}
        bestTime="May to September"
        activities={["Thames River Cruise", "Museum Visits", "Royal Palace Tours", "Theatre Shows", "Shopping"]}
        food={["Fish and Chips", "Sunday Roast", "English Breakfast", "Chicken Tikka Masala", "Scones"]}
      />
    ),
  },
  {
    category: "Interlaken, Switzerland",
    title: "Explore Jungfraujoch, Lauterbrunnen, Grindelwald, Lake Brienz & Harder Kulm",
    src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200",
    content: (
      <DummyContent
        city="Interlaken"
        description="Discover Switzerland's stunning alpine region, surrounded by snow-covered peaks, turquoise lakes, charming villages, and breathtaking mountain scenery."
        places={["Jungfraujoch", "Lauterbrunnen", "Grindelwald", "Lake Brienz", "Harder Kulm"]}
        bestTime="June to September and December to February"
        activities={["Paragliding", "Mountain Hiking", "Skiing", "Lake Cruises", "Scenic Train Rides"]}
        food={["Cheese Fondue", "Raclette", "Rösti", "Swiss Chocolate", "Zürcher Geschnetzeltes"]}
      />
    ),
  },
];

// ==========================================
// POPULAR CITY LIST COMPONENT
// ==========================================

export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card
      key={`${card.category}-${index}`}
      card={card}
      index={index}
      layout
    />
  ));

  return (
    <section className="w-full py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <span className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Discover the world
        </span>

        <h2 className="mt-2 text-2xl font-bold text-neutral-900 md:text-4xl dark:text-white">
          Popular Destinations to Explore
        </h2>

        <p className="mt-3 max-w-2xl text-sm text-neutral-500 md:text-base dark:text-neutral-400">
          Explore beautiful destinations, discover famous attractions,
          and find inspiration for your next adventure.
        </p>
      </div>

      <Carousel items={cards} />
    </section>
  );
}

export default PopularCityList;

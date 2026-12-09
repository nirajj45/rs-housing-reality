// Verified connectivity data strictly from supplied project briefs & official brochure

export const connectivityLocationsData = [
  {
    id: "charholi-corridor",
    projectRef: "charholi-residential-project",
    title: "Charholi, Pune",
    subtitle: "60-Metre-Wide Road-Touch Residential Location",
    description:
      "Located in Charholi, Pune on a 60-metre-wide road-touch corridor with direct proximity to educational institutions, healthcare, and arterial junctions.",
    landmarks: [
      { landmark: "Redcliffe School", distance: "100 metres", category: "Education" },
      { landmark: "IIM Nagpur Campus", distance: "700 metres", category: "Education" },
      { landmark: "YCM Hospital", distance: "1.5 km", category: "Healthcare" },
      { landmark: "Dudulgaon", distance: "1.5 km", category: "Locality" },
      { landmark: "Charholi Phata", distance: "1.5 km", category: "Junction" },
      {
        landmark: "Nashik Highway",
        distance: "2.5–3 km",
        category: "Highway",
        note: "Source mentions both 2.5 km and 3 km (exact distance subject to confirmation)",
      },
    ],
  },
  {
    id: "moshi-nashik-highway",
    projectRef: "mangalam-momento",
    title: "Moshi / Pune–Nashik Highway, Pimpri-Chinchwad",
    subtitle: "Mangalam Momento — Besides Moshi Fire Station",
    description:
      "Positioned along the Pune–Nashik Highway corridor in Moshi, Pimpri-Chinchwad, offering access to Bhosari MIDC, Talawade IT Park, schools, hospitals, and retail centers.",
    mapImage: "/images/projects/mangalam-momento/mangalam-momento-location-map.jpg",
    landmarks: [
      { landmark: "Bliss Hospital", distance: "1 km", category: "Healthcare" },
      { landmark: "Reliance Mall", distance: "1 km", category: "Lifestyle" },
      { landmark: "Pune–Nashik Highway", distance: "2 km (brochure table) / Highway-touch (site address)", category: "Highway" },
      { landmark: "Priyadarshani School", distance: "2.5 km", category: "Education" },
      { landmark: "Spine Road", distance: "3 km", category: "Connectivity" },
      { landmark: "Chinchwad Railway Station", distance: "3 km", category: "Transit" },
      { landmark: "Accord Hospital / Spine City Mall", distance: "4 km", category: "Healthcare / Retail" },
      { landmark: "SNBP School / City Pride School", distance: "4 km", category: "Education" },
      { landmark: "Bhosari MIDC / Talawade IT Park", distance: "7 km", category: "Work Hubs" },
      { landmark: "Chakan MIDC", distance: "12 km", category: "Work Hubs" },
      { landmark: "Pune Airport", distance: "17 km", category: "Transit" },
    ],
  },
];

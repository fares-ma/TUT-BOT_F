export const landmarks = [
{
  id: '1',
  name: 'Pyramids of Giza',
  region: 'Cairo',
  category: 'Archaeological',
  era: 'Pharaonic',
  price: 150,
  rating: 4.9,
  reviews: 1240,
  image:
  'https://images.unsplash.com/photo-1539667468225-eebb663053e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  'The Great Pyramid of Giza is the oldest and largest of the pyramids in the Giza pyramid complex bordering present-day Giza in Greater Cairo, Egypt.',
  lat: 29.9792,
  lng: 31.1342
},
{
  id: '2',
  name: 'Luxor Temple',
  region: 'Luxor',
  category: 'Archaeological',
  era: 'Pharaonic',
  price: 120,
  rating: 4.8,
  reviews: 890,
  image:
  'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  'Luxor Temple is a large Ancient Egyptian temple complex located on the east bank of the Nile River in the city today known as Luxor.',
  lat: 25.6996,
  lng: 32.6396
},
{
  id: '3',
  name: 'Abu Simbel',
  region: 'Aswan',
  category: 'Archaeological',
  era: 'Pharaonic',
  price: 200,
  rating: 5.0,
  reviews: 650,
  image:
  'https://images.unsplash.com/photo-1600520611035-84157ad4084d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  'The Abu Simbel temples are two massive rock-cut temples at Abu Simbel, a village in Aswan Governorate, Upper Egypt, near the border with Sudan.',
  lat: 22.3372,
  lng: 31.6258
},
{
  id: '4',
  name: 'Karnak Temple',
  region: 'Luxor',
  category: 'Archaeological',
  era: 'Pharaonic',
  price: 130,
  rating: 4.7,
  reviews: 720,
  image:
  'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  'The Karnak Temple Complex, commonly known as Karnak, comprises a vast mix of decayed temples, chapels, pylons, and other buildings near Luxor.',
  lat: 25.7188,
  lng: 32.6573
},
{
  id: '5',
  name: 'Siwa Oasis',
  region: 'Matrouh',
  category: 'Recreational',
  era: 'Modern',
  price: 300,
  rating: 4.9,
  reviews: 410,
  image:
  'https://images.unsplash.com/photo-1573155993874-d5d48af862ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  'Siwa Oasis is an urban oasis in Egypt between the Qattara Depression and the Great Sand Sea in the Western Desert.',
  lat: 29.2032,
  lng: 25.5195
},
{
  id: '6',
  name: 'Al-Azhar Mosque',
  region: 'Cairo',
  category: 'Religious',
  era: 'Islamic',
  price: 0,
  rating: 4.8,
  reviews: 530,
  image:
  'https://images.unsplash.com/photo-1585157603209-378be66ce2dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  description:
  "Al-Azhar Mosque is a mosque in Islamic Cairo in Egypt. Al-Mu'izz li-Din Allah of the Fatimid dynasty commissioned its construction for the newly established capital city in 970.",
  lat: 30.0458,
  lng: 31.2626
}];


export const reviews = [
{
  id: 1,
  name: 'Sarah Jenkins',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  rating: 5,
  text: 'TUTBOT made booking our trip to Luxor seamless. The AI assistant suggested the perfect itinerary for our budget!',
  location: 'London, UK'
},
{
  id: 2,
  name: 'Michael Chen',
  avatar:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  rating: 5,
  text: 'The 360° virtual tours helped us decide exactly which temples to visit. Incredible experience from start to finish.',
  location: 'Toronto, Canada'
},
{
  id: 3,
  name: 'Elena Rossi',
  avatar:
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  rating: 4,
  text: 'Loved the gamification! Earning the Pharaoh Explorer badge made visiting the historical sites even more fun.',
  location: 'Rome, Italy'
},
{
  id: 4,
  name: 'David Smith',
  avatar:
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  rating: 5,
  text: 'A beautifully designed platform. The interactive map made planning our route down the Nile incredibly intuitive.',
  location: 'Sydney, Australia'
}];


export const userData = {
  name: 'Alex Traveler',
  email: 'alex@example.com',
  avatar:
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 12,
  xp: 2450,
  nextLevelXp: 3000,
  badges: [
  {
    id: 'b1',
    name: 'Pharaoh Explorer',
    icon: 'Crown',
    description: 'Visited 5+ archaeological sites'
  },
  {
    id: 'b2',
    name: 'Nile Wanderer',
    icon: 'Waves',
    description: 'Took a Nile cruise'
  },
  {
    id: 'b3',
    name: 'Desert Nomad',
    icon: 'Sun',
    description: 'Visited Siwa or White Desert'
  }],

  currentTrips: [landmarks[0]],
  previousTrips: [landmarks[1], landmarks[3]],
  wishlist: [landmarks[2], landmarks[4]],
  favorites: [landmarks[0], landmarks[1]]
};

export const topTravelers = [
{
  id: 1,
  name: 'Omar Hassan',
  avatar:
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 42,
  badges: 18
},
{
  id: 2,
  name: 'Emma Watson',
  avatar:
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 38,
  badges: 15
},
{
  id: 3,
  name: 'Liam Chen',
  avatar:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 35,
  badges: 12
},
{
  id: 4,
  name: 'Sophia Patel',
  avatar:
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 31,
  badges: 10
},
{
  id: 5,
  name: 'Noah Smith',
  avatar:
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  level: 28,
  badges: 8
}];


export const travelStories = [
{
  id: 1,
  traveler: topTravelers[0],
  location: 'Luxor Temple',
  category: 'Archaeological',
  image:
  'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  'Witnessing the sunset at Luxor Temple was an unforgettable experience. The statues seemed to glow in the golden hour light.',
  likes: 342,
  comments: 45,
  date: '2 days ago'
},
{
  id: 2,
  traveler: topTravelers[1],
  location: 'Siwa Oasis',
  category: 'Recreational',
  image:
  'https://images.unsplash.com/photo-1573155993874-d5d48af862ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  'Floating in the salt lakes of Siwa is surreal. The water is so clear and buoyant, it feels like magic.',
  likes: 289,
  comments: 32,
  date: '5 days ago'
},
{
  id: 3,
  traveler: topTravelers[2],
  location: 'Al-Azhar Mosque',
  category: 'Religious',
  image:
  'https://images.unsplash.com/photo-1585157603209-378be66ce2dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  'The intricate architecture and peaceful atmosphere in the heart of bustling Cairo is truly remarkable.',
  likes: 156,
  comments: 18,
  date: '1 week ago'
},
{
  id: 4,
  traveler: topTravelers[3],
  location: 'Pyramids of Giza',
  category: 'Archaeological',
  image:
  'https://images.unsplash.com/photo-1539667468225-eebb663053e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  "Finally ticked this off my bucket list! The sheer scale of the pyramids is something photos just can't capture.",
  likes: 512,
  comments: 89,
  date: '2 weeks ago'
},
{
  id: 5,
  traveler: topTravelers[4],
  location: 'Abu Simbel',
  category: 'Archaeological',
  image:
  'https://images.unsplash.com/photo-1600520611035-84157ad4084d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  'The journey was long, but standing before these colossal statues made every minute worth it.',
  likes: 421,
  comments: 56,
  date: '3 weeks ago'
},
{
  id: 6,
  traveler: topTravelers[0],
  location: 'Karnak Temple',
  category: 'Archaeological',
  image:
  'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  excerpt:
  'Wandering through the Great Hypostyle Hall felt like stepping into another world. The columns are massive!',
  likes: 388,
  comments: 41,
  date: '1 month ago'
}];
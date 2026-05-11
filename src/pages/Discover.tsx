import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Map as MapIcon,
  Grid,
  Filter,
  Star,
  X,
  SlidersHorizontal } from
'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { landmarks } from '../data/mockData';
import { LandmarkCard } from '../components/LandmarkCard';
// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});
const eras = ['Pharaonic', 'Greco-Roman', 'Coptic', 'Islamic', 'Modern'];
const ratingOptions = [
{
  value: 0,
  label: 'All ratings'
},
{
  value: 3,
  label: '3.0+'
},
{
  value: 4,
  label: '4.0+'
},
{
  value: 4.5,
  label: '4.5+'
}];

const MAX_PRICE = 500;
export function Discover() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [minRating, setMinRating] = useState<number>(0);
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);
  const toggleEra = (era: string) => {
    setSelectedEra((prev) =>
    prev.includes(era) ? prev.filter((e) => e !== era) : [...prev, era]
    );
  };
  const filteredLandmarks = useMemo(() => {
    return landmarks.filter((l) => {
      const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.region.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesEra = selectedEra.length === 0 || selectedEra.includes(l.era);
      const matchesPrice = l.price <= maxPrice;
      const matchesRating = l.rating >= minRating;
      return matchesSearch && matchesEra && matchesPrice && matchesRating;
    });
  }, [searchQuery, selectedEra, maxPrice, minRating]);
  const activeFilterCount =
  selectedEra.length + (
  maxPrice < MAX_PRICE ? 1 : 0) + (
  minRating > 0 ? 1 : 0);
  const resetFilters = () => {
    setSelectedEra([]);
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setSearchQuery('');
  };
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8 min-h-[80vh]">
      <aside className="hidden md:block w-72 flex-shrink-0">
        <FilterPanel
          selectedEra={selectedEra}
          toggleEra={toggleEra}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          activeFilterCount={activeFilterCount}
          onReset={resetFilters}
          resultCount={filteredLandmarks.length} />
        
      </aside>

      <div className="flex-1">
        {/* Top Bar */}
        <div className="glass rounded-[20px] p-4 mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between sticky top-24 z-30">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy/40 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search landmarks, regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/50 dark:bg-slate-card/60 border border-sand dark:border-slate-border rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-gold/50 text-sm text-navy dark:text-slate-100" />
            
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpenMobile(true)}
              className="md:hidden relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-slate-card text-navy dark:text-slate-100 border border-sand dark:border-slate-border">
              
              <SlidersHorizontal className="w-4 h-4" /> Filters
              {activeFilterCount > 0 &&
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-white text-xs rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              }
            </button>

            <div className="flex bg-sand/50 dark:bg-slate-border p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-card shadow-sm text-royal dark:text-gold' : 'text-navy/60 dark:text-slate-300 hover:text-navy'}`}>
                
                <Grid className="w-4 h-4" /> Grid
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'map' ? 'bg-white dark:bg-slate-card shadow-sm text-royal dark:text-gold' : 'text-navy/60 dark:text-slate-300 hover:text-navy'}`}>
                
                <MapIcon className="w-4 h-4" /> Map
              </button>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 &&
        <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-medium text-navy/60 dark:text-slate-400">
              Active filters:
            </span>
            {selectedEra.map((era) =>
          <button
            key={era}
            onClick={() => toggleEra(era)}
            className="inline-flex items-center gap-1 bg-royal/10 dark:bg-gold/10 text-royal dark:text-gold px-3 py-1 rounded-lg text-xs font-medium hover:bg-royal/20 dark:hover:bg-gold/20">
            
                {era} <X className="w-3 h-3" />
              </button>
          )}
            {maxPrice < MAX_PRICE &&
          <button
            onClick={() => setMaxPrice(MAX_PRICE)}
            className="inline-flex items-center gap-1 bg-gold/10 text-gold px-3 py-1 rounded-lg text-xs font-medium hover:bg-gold/20">
            
                Under {maxPrice} EGP <X className="w-3 h-3" />
              </button>
          }
            {minRating > 0 &&
          <button
            onClick={() => setMinRating(0)}
            className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-lg text-xs font-medium hover:bg-amber-200">
            
                <Star className="w-3 h-3 fill-current" /> {minRating}+
                <X className="w-3 h-3" />
              </button>
          }
            <button
            onClick={resetFilters}
            className="text-xs text-navy/50 dark:text-slate-400 hover:text-navy underline ml-2">
            
              Clear all
            </button>
          </div>
        }

        {viewMode === 'grid' ?
        filteredLandmarks.length === 0 ?
        <EmptyState onReset={resetFilters} /> :

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLandmarks.map((landmark, idx) =>
          <motion.div
            key={landmark.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: idx * 0.05
            }}>
            
                  <LandmarkCard landmark={landmark} />
                </motion.div>
          )}
            </div> :


        <div className="h-[600px] bg-white dark:bg-slate-card rounded-[25px] p-2 shadow-soft dark:shadow-soft-dark border border-sand dark:border-slate-border relative z-0">
            <MapContainer
            center={[26.8206, 30.8025]}
            zoom={6}
            scrollWheelZoom={false}
            className="w-full h-full rounded-[20px]">
            
              <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
              {filteredLandmarks.map((landmark) =>
            <Marker
              key={landmark.id}
              position={[landmark.lat, landmark.lng]}>
              
                  <Popup className="rounded-xl">
                    <div className="p-1 min-w-[200px]">
                      <img
                    src={landmark.image}
                    alt={landmark.name}
                    className="w-full h-24 object-cover rounded-lg mb-2" />
                  
                      <h4 className="font-serif font-bold text-navy">
                        {landmark.name}
                      </h4>
                      <p className="text-xs text-navy/60 mb-2">
                        {landmark.region}
                      </p>
                      <button
                    onClick={() => navigate(`/landmark/${landmark.id}`)}
                    className="w-full bg-royal text-white text-xs py-1.5 rounded-lg hover:bg-royal/90">
                    
                        View Details
                      </button>
                    </div>
                  </Popup>
                </Marker>
            )}
            </MapContainer>
          </div>
        }
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filtersOpenMobile &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="md:hidden fixed inset-0 bg-navy/50 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setFiltersOpenMobile(false)}>
          
            <motion.div
            initial={{
              y: '100%'
            }}
            animate={{
              y: 0
            }}
            exit={{
              y: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300
            }}
            onClick={(e) => e.stopPropagation()}
            className="bg-offwhite dark:bg-midnight w-full rounded-t-[30px] max-h-[85vh] overflow-y-auto">
            
              <div className="flex items-center justify-between p-6 sticky top-0 bg-offwhite dark:bg-midnight border-b border-sand dark:border-slate-border">
                <h2 className="text-xl font-serif font-bold text-navy dark:text-slate-100">
                  Filters
                </h2>
                <button
                onClick={() => setFiltersOpenMobile(false)}
                className="w-9 h-9 rounded-full hover:bg-sand/50 dark:hover:bg-slate-border flex items-center justify-center">
                
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <FilterPanel
                selectedEra={selectedEra}
                toggleEra={toggleEra}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                activeFilterCount={activeFilterCount}
                onReset={resetFilters}
                resultCount={filteredLandmarks.length}
                noWrapper />
              
                <button
                onClick={() => setFiltersOpenMobile(false)}
                className="w-full mt-6 bg-gold text-white py-3 rounded-xl font-medium hover:bg-gold/90 transition-colors">
                
                  Show {filteredLandmarks.length} results
                </button>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
interface FilterPanelProps {
  selectedEra: string[];
  toggleEra: (era: string) => void;
  maxPrice: number;
  setMaxPrice: (n: number) => void;
  minRating: number;
  setMinRating: (n: number) => void;
  activeFilterCount: number;
  onReset: () => void;
  resultCount: number;
  noWrapper?: boolean;
}
function FilterPanel({
  selectedEra,
  toggleEra,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  activeFilterCount,
  onReset,
  resultCount,
  noWrapper
}: FilterPanelProps) {
  const content =
  <>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-navy dark:text-slate-100 font-serif font-bold text-xl">
          <Filter className="w-5 h-5 text-royal dark:text-gold" /> Filters
          {activeFilterCount > 0 &&
        <span className="text-xs font-sans font-medium bg-gold text-white px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
        }
        </div>
        {activeFilterCount > 0 &&
      <button
        onClick={onReset}
        className="text-xs text-navy/50 dark:text-slate-400 hover:text-navy underline">
        
            Reset
          </button>
      }
      </div>

      <div className="text-xs text-navy/60 dark:text-slate-400 mb-6">
        Showing{' '}
        <span className="font-bold text-navy dark:text-slate-100">
          {resultCount}
        </span>{' '}
        {resultCount === 1 ? 'place' : 'places'}
      </div>

      <div className="mb-8">
        <h3 className="font-medium text-navy dark:text-slate-100 mb-4 text-sm uppercase tracking-wider">
          Historical Era
        </h3>
        <div className="space-y-3">
          {eras.map((era) =>
        <label
          key={era}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => toggleEra(era)}>
          
              <div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${selectedEra.includes(era) ? 'bg-royal dark:bg-gold border-royal dark:border-gold' : 'border-navy/20 dark:border-slate-border group-hover:border-royal dark:group-hover:border-gold'}`}>
            
                {selectedEra.includes(era) &&
            <div className="w-2 h-2 bg-white rounded-sm" />
            }
              </div>
              <span className="text-sm text-navy/80 dark:text-slate-300 group-hover:text-navy dark:group-hover:text-slate-100">
                {era}
              </span>
            </label>
        )}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-navy dark:text-slate-100 text-sm uppercase tracking-wider">
            Price Range
          </h3>
          <span className="text-xs font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-md">
            {maxPrice === MAX_PRICE ?
          'Any' :
          maxPrice === 0 ?
          'Free' :
          `≤ ${maxPrice} EGP`}
          </span>
        </div>
        <input
        type="range"
        min="0"
        max={MAX_PRICE}
        step="10"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="w-full accent-gold" />
      
        <div className="flex justify-between text-xs text-navy/50 dark:text-slate-400 mt-2">
          <span>Free</span>
          <span>{MAX_PRICE}+ EGP</span>
        </div>
      </div>

      <div className="mb-2">
        <h3 className="font-medium text-navy dark:text-slate-100 mb-4 text-sm uppercase tracking-wider">
          User Rating
        </h3>
        <div className="space-y-2">
          {ratingOptions.map((opt) =>
        <button
          key={opt.value}
          onClick={() => setMinRating(opt.value)}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${minRating === opt.value ? 'bg-gold/10 text-navy dark:text-slate-100 font-medium' : 'text-navy/70 dark:text-slate-300 hover:bg-sand/30 dark:hover:bg-slate-border'}`}>
          
              <span className="flex items-center gap-2">
                {opt.value > 0 &&
            <Star className="w-4 h-4 fill-gold text-gold" />
            }
                {opt.label}
              </span>
              <div
            className={`w-4 h-4 rounded-full border-2 ${minRating === opt.value ? 'border-gold bg-gold' : 'border-navy/20 dark:border-slate-border'}`}>
            
                {minRating === opt.value &&
            <div className="w-full h-full rounded-full border-2 border-white" />
            }
              </div>
            </button>
        )}
        </div>
      </div>
    </>;

  if (noWrapper) return content;
  return (
    <div className="sticky top-28 bg-white dark:bg-slate-card rounded-[25px] p-6 shadow-soft dark:shadow-soft-dark border border-sand dark:border-slate-border">
      {content}
    </div>);

}
function EmptyState({ onReset }: {onReset: () => void;}) {
  return (
    <div className="bg-white dark:bg-slate-card rounded-[25px] p-12 text-center border border-dashed border-sand dark:border-slate-border">
      <div className="w-16 h-16 mx-auto mb-4 bg-sand/40 dark:bg-slate-border rounded-full flex items-center justify-center">
        <Search className="w-8 h-8 text-navy/40 dark:text-slate-400" />
      </div>
      <h3 className="text-xl font-serif font-bold text-navy dark:text-slate-100 mb-2">
        No landmarks match your filters
      </h3>
      <p className="text-sm text-navy/60 dark:text-slate-400 mb-6">
        Try adjusting your filters or search query to discover more places.
      </p>
      <button
        onClick={onReset}
        className="bg-gold text-white px-6 py-2.5 rounded-xl font-medium hover:bg-gold/90 hover:shadow-glow transition-all">
        
        Reset filters
      </button>
    </div>);

}
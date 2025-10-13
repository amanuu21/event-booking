import React, { useState, useEffect } from 'react';
import { 
  FaCalendarAlt, 
  FaSearch, 
  FaUser, 
  FaMapMarkerAlt, 
  FaUsers, 
  FaStar, 
  FaArrowLeft,
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaMoon,
  FaSun,
  FaGlobe,
  FaTicketAlt,
  FaClock,
  FaHeart,
  FaShare,
  FaFilter,
  FaChevronDown,
  FaBookmark,
  FaShareAlt,
  FaRegHeart,
  FaRegBookmark,
  FaShoppingCart,
  FaCreditCard,
  FaLock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle
} from 'react-icons/fa';

// Types
interface Event {
  id: string;
  title: string;
  titleAm: string;
  description: string;
  descriptionAm: string;
  date: string;
  time: string;
  location: string;
  locationAm: string;
  price: number;
  image: string;
  category: string;
  categoryAm: string;
  availableTickets: number;
  organizer: {
    name: string;
    nameAm: string;
    rating: number;
    totalEvents: number;
  };
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
}

interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  ticketCount: number;
  specialRequests: string;
}

interface Organizer {
  id: string;
  name: string;
  nameAm: string;
  rating: number;
  totalEvents: number;
  description: string;
  descriptionAm: string;
  image: string;
  categories: string[];
}

// Translation interface
interface Translations {
  [key: string]: {
    en: string;
    am: string;
  };
}

// Mock Data
const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Innovation Summit 2024',
    titleAm: 'የቴክኖሎጂ ኢንኖቬሽን ሸፈን 2024',
    description: 'Join the most anticipated technology conference of the year featuring industry leaders and innovative startups.',
    descriptionAm: 'የዓመቱ በጣም የሚጠበቀው የቴክኖሎጂ ኮንፈረንስ ይቀላቀሉ።',
    date: '2024-03-15',
    time: '09:00 AM - 05:00 PM',
    location: 'San Francisco Convention Center',
    locationAm: 'የሳን ፍራንሲስኮ ኮንቬንሽን ማዕከል',
    price: 299,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop&auto=format',
    category: 'Conference',
    categoryAm: 'ኮንፈረንስ',
    availableTickets: 45,
    organizer: {
      name: 'Tech Global',
      nameAm: 'ቴክ ግሎባል',
      rating: 4.8,
      totalEvents: 127
    },
    isFeatured: true,
    isNew: true
  },
  {
    id: '2',
    title: 'Yoga & Mindfulness Retreat',
    titleAm: 'የዮጋ እና የማዕከል ማግኛ ሬትሪት',
    description: 'A full day of yoga, meditation, and wellness activities in a serene natural environment.',
    descriptionAm: 'በተፈጥሮ ውበት ውስጥ የሙሉ ቀን ዮጋ፣ ማሰላሰል እና የጤና እንቅስቃሴዎች።',
    date: '2024-03-20',
    time: '08:00 AM - 06:00 PM',
    location: 'Golden Gate Park',
    locationAm: 'ጎልደን ጌት ፓርክ',
    price: 89,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop&auto=format',
    category: 'Wellness',
    categoryAm: 'ጤና',
    availableTickets: 20,
    organizer: {
      name: 'Mindful Living',
      nameAm: 'ጠንካራ ሕይወት',
      rating: 4.9,
      totalEvents: 53
    },
    isTrending: true
  }
];

// Mock Organizers Data
const mockOrganizers: Organizer[] = [
  {
    id: '1',
    name: 'Tech Global',
    nameAm: 'ቴክ ግሎባል',
    rating: 4.8,
    totalEvents: 127,
    description: 'Leading technology event organizer specializing in conferences, workshops, and innovation summits.',
    descriptionAm: 'በኮንፈረንሶች፣ አውደ ማሰልጠኛዎች እና የኢንኖቬሽን ሸፈኖች የሚያጣራ መሪ የቴክኖሎጂ ክስተት አዘጋጅ።',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&auto=format',
    categories: ['Conference', 'Workshop', 'Business']
  }
];

// Translations
const translations: Translations = {
  discoverEvents: {
    en: 'Discover Amazing Events Near You',
    am: 'በአካባቢዎ የሚገኙ አስደናቂ ክስተቶችን ይፈልጉ'
  },
  heroSubtitle: {
    en: 'From tech conferences to music festivals, find and book your next unforgettable experience',
    am: 'ከቴክኖሎጂ ኮንፈረንሶች እስከ ሙዚቃ ፌስቲቫሎች፣ ቀጣዩን የማይረሳ ተሞክሮዎን ያግኙ እና ይያዙ'
  },
  exploreEvents: {
    en: 'Explore Events',
    am: 'ክስተቶችን ይፈልጉ'
  },
  events: {
    en: 'Events',
    am: 'ክስተቶች'
  },
  attendees: {
    en: 'Happy Attendees',
    am: 'ደስተኛ ተሳታፊዎች'
  },
  cities: {
    en: 'Cities',
    am: 'ከተሞች'
  },
  upcomingEvents: {
    en: 'Upcoming Events',
    am: 'የሚመጡ ክስተቶች'
  },
  bookNow: {
    en: 'Book Now',
    am: 'አሁን ያዙ'
  },
  featured: {
    en: 'Featured',
    am: 'የተለዩ'
  },
  trending: {
    en: 'Trending',
    am: 'ታዋቂ'
  },
  new: {
    en: 'New',
    am: 'አዲስ'
  },
  all: {
    en: 'All',
    am: 'ሁሉም'
  },
  conference: {
    en: 'Conference',
    am: 'ኮንፈረንስ'
  },
  wellness: {
    en: 'Wellness',
    am: 'ጤና'
  },
  business: {
    en: 'Business',
    am: 'ንግድ'
  },
  music: {
    en: 'Music',
    am: 'ሙዚቃ'
  },
  food: {
    en: 'Food',
    am: 'ምግብ'
  },
  workshop: {
    en: 'Workshop',
    am: 'አውደ ማሰልጠኛ'
  },
  searchPlaceholder: {
    en: 'Search events, categories, locations...',
    am: 'ክስተቶችን፣ ምድቦችን፣ ቦታዎችን ይፈልጉ...'
  },
  discover: {
    en: 'Discover',
    am: 'ይፈልጉ'
  },
  categories: {
    en: 'Categories',
    am: 'ምድቦች'
  },
  organizers: {
    en: 'Organizers',
    am: 'አዘጋጆች'
  },
  signIn: {
    en: 'Sign In',
    am: 'ግባ'
  },
  dateTime: {
    en: 'Date & Time',
    am: 'ቀን እና ሰዓት'
  },
  location: {
    en: 'Location',
    am: 'ቦታ'
  },
  availableTickets: {
    en: 'Available Tickets',
    am: 'የሚገኙ ትኬቶች'
  },
  organizedBy: {
    en: 'Organized by',
    am: 'የዘጋጀው'
  },
  eventsHosted: {
    en: 'events hosted',
    am: 'ክስተቶች አዘጋጅቷል'
  },
  bookThisEvent: {
    en: 'Book This Event',
    am: 'ይህን ክስተት ያዙ'
  },
  bookYourTickets: {
    en: 'Book Your Tickets',
    am: 'ትኬቶችዎን ያዙ'
  },
  firstName: {
    en: 'First Name',
    am: 'ስም'
  },
  lastName: {
    en: 'Last Name',
    am: 'የአባት ስም'
  },
  email: {
    en: 'Email Address',
    am: 'የኢሜይል አድራሻ'
  },
  phone: {
    en: 'Phone Number',
    am: 'ስልክ ቁጥር'
  },
  numberOfTickets: {
    en: 'Number of Tickets',
    am: 'የትኬቶች ብዛት'
  },
  specialRequests: {
    en: 'Special Requests (Optional)',
    am: 'ልዩ ጥያቄዎች (አማራጭ)'
  },
  total: {
    en: 'Total',
    am: 'ጠቅላላ'
  },
  confirmBooking: {
    en: 'Confirm Booking',
    am: 'ቅድመ ማሰራየት ያረጋግጡ'
  },
  remaining: {
    en: 'remaining',
    am: 'ቀርቷል'
  },
  contactUs: {
    en: 'Contact Us',
    am: 'ያግኙን'
  },
  quickLinks: {
    en: 'Quick Links',
    am: 'ፈጣን አገናኞች'
  },
  company: {
    en: 'Company',
    am: 'ኩባንያ'
  },
  followUs: {
    en: 'Follow Us',
    am: 'ተከተሉን'
  },
  aboutUs: {
    en: 'About Us',
    am: 'ስለ እኛ'
  },
  careers: {
    en: 'Careers',
    am: 'ስራዎች'
  },
  blog: {
    en: 'Blog',
    am: 'ብሎግ'
  },
  contact: {
    en: 'Contact',
    am: 'አግኙን'
  },
  securePayment: {
    en: 'Secure Payment',
    am: 'ደህንነቱ የተጠበቀ ክፍያ'
  },
  soldOut: {
    en: 'Sold Out',
    am: 'ተሽጧል'
  },
  limitedAvailability: {
    en: 'Limited Availability',
    am: 'የተገደበ ቁጥር'
  },
  popularOrganizers: {
    en: 'Popular Organizers',
    am: 'ታዋቂ አዘጋጆች'
  },
  viewAllEvents: {
    en: 'View All Events',
    am: 'ሁሉንም ክስተቶች ይመልከቱ'
  },
  allCategories: {
    en: 'All Categories',
    am: 'ሁሉም ምድቦች'
  },
  seeAllOrganizers: {
    en: 'See All Organizers',
    am: 'ሁሉንም አዘጋጆች ይመልከቱ'
  },
  organizerEvents: {
    en: 'Organizer Events',
    am: 'የአዘጋጅ ክስተቶች'
  },
  privacyPolicy: {
    en: 'Privacy Policy',
    am: 'የግላዊነት ፖሊሲ'
  },
  termsOfService: {
    en: 'Terms of Service',
    am: 'የአገልግሎት ውሎች'
  },
  cookiePolicy: {
    en: 'Cookie Policy',
    am: 'የኩኪ ፖሊሲ'
  }
};

// Main App Component
type AppView = 'home' | 'event-detail' | 'booking' | 'organizers' | 'categories';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'am'>('en');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookingForm, setBookingForm] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ticketCount: 1,
    specialRequests: ''
  });

  // Initialize dark mode from system preference
  useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
  }, []);

  // Apply dark mode to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const getEventField = (event: Event, field: keyof Event): string => {
    if (language === 'am' && typeof event[field] === 'string') {
      const amharicField = `${field}Am` as keyof Event;
      return (event[amharicField] as string) || (event[field] as string);
    }
    return event[field] as string;
  };

  const getOrganizerName = (organizer: Event['organizer']): string => {
    return language === 'am' ? organizer.nameAm : organizer.name;
  };

  const toggleFavorite = (eventId: string) => {
    setFavorites(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const categories = [
    { id: 'all', name: t('all'), icon: <FaFilter /> },
    { id: 'conference', name: t('conference'), icon: <FaUsers /> },
    { id: 'wellness', name: t('wellness'), icon: <FaHeart /> },
    { id: 'business', name: t('business'), icon: <FaCreditCard /> },
    { id: 'music', name: t('music'), icon: <FaShareAlt /> },
    { id: 'food', name: t('food'), icon: <FaTicketAlt /> },
    { id: 'workshop', name: t('workshop'), icon: <FaBookmark /> }
  ];

  const filteredEvents = mockEvents.filter(event => {
    const matchesCategory = selectedCategory === 'all' || 
      event.category.toLowerCase() === selectedCategory;
    
    const matchesSearch = searchQuery === '' || 
      getEventField(event, 'title').toLowerCase().includes(searchQuery.toLowerCase()) ||
      getEventField(event, 'description').toLowerCase().includes(searchQuery.toLowerCase()) ||
      getEventField(event, 'location').toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setCurrentView('event-detail');
  };

  const handleBookClick = (event: Event) => {
    setSelectedEvent(event);
    setCurrentView('booking');
    setBookingForm(prev => ({ ...prev, ticketCount: 1 }));
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedEvent(null);
  };

  const handleBackToEvent = () => {
    if (selectedEvent) {
      setCurrentView('event-detail');
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingForm);
    setCurrentView('home');
    setSelectedEvent(null);
    setBookingForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      ticketCount: 1,
      specialRequests: ''
    });
  };

  const handleBookingChange = (field: keyof BookingFormData, value: string | number) => {
    setBookingForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNavigation = (view: AppView) => {
    setCurrentView(view);
    setSelectedEvent(null);
  };

  // Styles
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    header: {
      background: darkMode 
        ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      position: 'sticky' as const,
      top: 0,
      zIndex: 1000
    },
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 0'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      cursor: 'pointer'
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      background: darkMode ? '#374151' : 'white',
      borderRadius: '25px',
      padding: '0.5rem 1rem',
      width: '400px',
      gap: '0.5rem'
    },
    searchInput: {
      border: 'none',
      outline: 'none',
      width: '100%',
      fontSize: '0.9rem',
      background: 'transparent',
      color: darkMode ? 'white' : '#333'
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      fontWeight: '500',
      transition: 'opacity 0.2s',
      cursor: 'pointer',
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      background: 'rgba(255, 255, 255, 0.1)'
    },
    activeNavLink: {
      background: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      textDecoration: 'none',
      fontWeight: '500',
      cursor: 'pointer',
      padding: '0.5rem 1rem',
      borderRadius: '8px'
    },
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    controlButton: {
      background: 'rgba(255, 255, 255, 0.1)',
      border: 'none',
      color: 'white',
      padding: '0.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.2s'
    },
    hero: {
      background: darkMode 
        ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '4rem 0',
      textAlign: 'center' as const
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '700',
      marginBottom: '1rem',
      background: 'linear-gradient(45deg, #fff, #e0e7ff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      marginBottom: '2rem',
      opacity: 0.9,
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    ctaButton: {
      background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
      color: 'white',
      border: 'none',
      padding: '1rem 2rem',
      fontSize: '1.1rem',
      fontWeight: '600',
      borderRadius: '50px',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      margin: '0 auto'
    },
    statsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '3rem',
      marginTop: '3rem'
    },
    stat: {
      textAlign: 'center' as const
    },
    section: {
      padding: '4rem 0',
      background: darkMode ? '#111827' : '#f8fafc'
    },
    sectionTitle: {
      fontSize: '2.5rem',
      textAlign: 'center' as const,
      marginBottom: '3rem',
      color: darkMode ? 'white' : '#1a202c'
    },
    filterBar: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap' as const
    },
    filterButton: (active: boolean) => ({
      padding: '0.75rem 1.5rem',
      border: `2px solid ${active ? '#667eea' : darkMode ? '#374151' : '#e2e8f0'}`,
      background: active ? '#667eea' : darkMode ? '#1f2937' : 'white',
      color: active ? 'white' : (darkMode ? '#d1d5db' : '#4a5568'),
      borderRadius: '25px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }),
    eventGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem',
      marginTop: '2rem'
    },
    card: {
      background: darkMode ? '#1f2937' : 'white',
      borderRadius: '12px',
      overflow: 'hidden' as const,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer',
      border: darkMode ? '1px solid #374151' : 'none'
    },
    cardImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover' as const
    },
    cardBadge: {
      position: 'absolute' as const,
      top: '1rem',
      right: '1rem',
      background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem'
    },
    cardContent: {
      padding: '1.5rem'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      marginBottom: '0.5rem',
      color: darkMode ? 'white' : '#1a202c'
    },
    cardDescription: {
      color: darkMode ? '#9ca3af' : '#718096',
      fontSize: '0.9rem',
      marginBottom: '1rem'
    },
    cardMeta: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: darkMode ? '#9ca3af' : '#4a5568',
      fontSize: '0.9rem'
    },
    priceSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '1rem'
    },
    price: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#667eea'
    },
    bookButton: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    backButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: darkMode ? '#374151' : 'white',
      border: `2px solid ${darkMode ? '#4b5563' : '#e2e8f0'}`,
      color: darkMode ? 'white' : '#374151',
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      cursor: 'pointer',
      marginBottom: '2rem'
    },
    footer: {
      background: darkMode ? '#1f2937' : '#2d3748',
      color: 'white',
      padding: '3rem 0',
      marginTop: 'auto'
    }
  };

  // Header Component
  const Header = () => {
    return (
      <header style={styles.header}>
        <div style={styles.container}>
          <nav style={styles.nav}>
            <div style={styles.logo} onClick={() => handleNavigation('home')}>
              <FaCalendarAlt size={28} />
              EventBook
            </div>

            <div style={styles.searchBar}>
              <FaSearch size={16} color={darkMode ? '#9ca3af' : '#666'} />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')} 
                style={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={styles.navLinks}>
              <div 
                style={currentView === 'home' ? styles.activeNavLink : styles.navLink}
                onClick={() => handleNavigation('home')}
              >
                {t('discover')}
              </div>
              <div 
                style={currentView === 'categories' ? styles.activeNavLink : styles.navLink}
                onClick={() => handleNavigation('categories')}
              >
                {t('categories')}
              </div>
              <div 
                style={currentView === 'organizers' ? styles.activeNavLink : styles.navLink}
                onClick={() => handleNavigation('organizers')}
              >
                {t('organizers')}
              </div>
              
              <div style={styles.controls}>
                <button 
                  style={styles.controlButton}
                  onClick={() => setDarkMode(!darkMode)}
                >
                  {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
                </button>
                
                <button 
                  style={styles.controlButton}
                  onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
                >
                  <FaGlobe size={16} />
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.9rem' }}>
                    {language === 'en' ? 'EN' : 'AM'}
                  </span>
                </button>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <FaUser size={16} />
                  <div style={styles.navLink}>{t('signIn')}</div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>
    );
  };

  // Hero Component
  const Hero = () => {
    return (
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 style={styles.heroTitle}>{t('discoverEvents')}</h1>
          <p style={styles.heroSubtitle}>
            {t('heroSubtitle')}
          </p>
          <button style={styles.ctaButton} onClick={() => handleNavigation('categories')}>
            <FaTicketAlt />
            {t('exploreEvents')}
          </button>
          
          <div style={styles.statsContainer}>
            <div style={styles.stat}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', display: 'block' }}>10K+</span>
              <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{t('events')}</span>
            </div>
            <div style={styles.stat}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', display: 'block' }}>50K+</span>
              <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{t('attendees')}</span>
            </div>
            <div style={styles.stat}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', display: 'block' }}>100+</span>
              <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{t('cities')}</span>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // EventCard Component
  const EventCard: React.FC<{ event: Event }> = ({ event }) => {
    const isFavorite = favorites.includes(event.id);

    return (
      <div 
        style={styles.card} 
        onClick={() => handleEventClick(event)}
      >
        <div style={{ position: 'relative' }}>
          <img src={event.image} alt={getEventField(event, 'title')} style={styles.cardImage} />
          {event.isFeatured && (
            <div style={styles.cardBadge}>
              <FaStar size={12} />
              {t('featured')}
            </div>
          )}
        </div>
        <div style={styles.cardContent}>
          <div style={styles.cardTitle}>
            {getEventField(event, 'title')}
            <button 
              style={{
                background: 'none',
                border: 'none',
                color: isFavorite ? '#f56565' : (darkMode ? '#9ca3af' : '#cbd5e0'),
                cursor: 'pointer'
              }}
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(event.id);
              }}
            >
              {isFavorite ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>
          <p style={styles.cardDescription}>{getEventField(event, 'description')}</p>
          
          <div style={styles.cardMeta}>
            <div style={styles.metaItem}>
              <FaCalendarAlt size={14} />
              {new Date(event.date).toLocaleDateString()} • {event.time}
            </div>
            <div style={styles.metaItem}>
              <FaMapMarkerAlt size={14} />
              {getEventField(event, 'location')}
            </div>
          </div>

          <div style={styles.priceSection}>
            <div style={styles.price}>${event.price}</div>
            <button 
              style={styles.bookButton} 
              onClick={(e) => {
                e.stopPropagation();
                handleBookClick(event);
              }}
            >
              <FaTicketAlt />
              {t('bookNow')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // EventGrid Component
  const EventGrid = () => {
    return (
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>{t('upcomingEvents')}</h2>
          
          <div style={styles.filterBar}>
            {categories.map(category => (
              <button
                key={category.id}
                style={styles.filterButton(selectedCategory === category.id)}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>

          <div style={styles.eventGrid}>
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>
    );
  };

  // EventDetailView Component
  const EventDetailView = () => {
    if (!selectedEvent) return null;

    return (
      <div style={styles.section}>
        <div style={styles.container}>
          <button style={styles.backButton} onClick={handleBackToHome}>
            <FaArrowLeft size={16} />
            {language === 'en' ? 'Back to Events' : 'ወደ ክስተቶች ተመለስ'}
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: darkMode ? 'white' : '#1a202c' }}>
                {getEventField(selectedEvent, 'title')}
              </h1>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: darkMode ? '#d1d5db' : '#4a5568', marginBottom: '2rem' }}>
                {getEventField(selectedEvent, 'description')}
              </p>
              
              <div style={styles.cardMeta}>
                <div style={styles.metaItem}>
                  <FaCalendarAlt size={18} />
                  <div>
                    <strong>{t('dateTime')}:</strong> {new Date(selectedEvent.date).toLocaleDateString()} • {selectedEvent.time}
                  </div>
                </div>
                <div style={styles.metaItem}>
                  <FaMapMarkerAlt size={18} />
                  <div>
                    <strong>{t('location')}:</strong> {getEventField(selectedEvent, 'location')}
                  </div>
                </div>
              </div>
            </div>
            
            <div style={{ background: darkMode ? '#1f2937' : 'white', padding: '2rem', borderRadius: '12px' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#667eea' }}>
                  ${selectedEvent.price}
                </div>
              </div>
              
              <button 
                style={{ ...styles.bookButton, width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                onClick={() => handleBookClick(selectedEvent)}
              >
                <FaTicketAlt />
                {t('bookThisEvent')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // BookingFormView Component
  const BookingFormView = () => {
    if (!selectedEvent) return null;

    const totalPrice = selectedEvent.price * bookingForm.ticketCount;

    return (
      <div style={styles.section}>
        <div style={styles.container}>
          <button style={styles.backButton} onClick={handleBackToEvent}>
            <FaArrowLeft size={16} />
            {language === 'en' ? 'Back to Event' : 'ወደ ክስተት ተመለስ'}
          </button>

          <h2 style={styles.sectionTitle}>{t('bookYourTickets')}</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <div style={styles.card}>
                <img src={selectedEvent.image} alt={getEventField(selectedEvent, 'title')} style={styles.cardImage} />
                <div style={styles.cardContent}>
                  <h3 style={styles.cardTitle}>{getEventField(selectedEvent, 'title')}</h3>
                  <div style={styles.cardMeta}>
                    <div style={styles.metaItem}>
                      <FaCalendarAlt size={14} />
                      {new Date(selectedEvent.date).toLocaleDateString()} • {selectedEvent.time}
                    </div>
                    <div style={styles.metaItem}>
                      <FaMapMarkerAlt size={14} />
                      {getEventField(selectedEvent, 'location')}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: darkMode ? '#1f2937' : 'white', padding: '2rem', borderRadius: '12px' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{t('firstName')}</label>
                <input
                  type="text"
                  style={{ width: '100%', padding: '0.75rem', border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`, borderRadius: '8px', background: darkMode ? '#374151' : 'white', color: darkMode ? 'white' : '#374151' }}
                  value={bookingForm.firstName}
                  onChange={(e) => handleBookingChange('firstName', e.target.value)}
                  required
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{t('lastName')}</label>
                <input
                  type="text"
                  style={{ width: '100%', padding: '0.75rem', border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`, borderRadius: '8px', background: darkMode ? '#374151' : 'white', color: darkMode ? 'white' : '#374151' }}
                  value={bookingForm.lastName}
                  onChange={(e) => handleBookingChange('lastName', e.target.value)}
                  required
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{t('email')}</label>
                <input
                  type="email"
                  style={{ width: '100%', padding: '0.75rem', border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`, borderRadius: '8px', background: darkMode ? '#374151' : 'white', color: darkMode ? 'white' : '#374151' }}
                  value={bookingForm.email}
                  onChange={(e) => handleBookingChange('email', e.target.value)}
                  required
                />
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>{t('numberOfTickets')}</label>
                <select
                  style={{ width: '100%', padding: '0.75rem', border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`, borderRadius: '8px', background: darkMode ? '#374151' : 'white', color: darkMode ? 'white' : '#374151' }}
                  value={bookingForm.ticketCount}
                  onChange={(e) => handleBookingChange('ticketCount', parseInt(e.target.value))}
                >
                  {[...Array(Math.min(selectedEvent.availableTickets, 10))].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i + 1 === 1 ? 'ticket' : 'tickets'}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ background: darkMode ? '#374151' : '#f7fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>{t('total')}:</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#667eea' }}>
                    ${totalPrice}
                  </span>
                </div>
              </div>

              <button 
                type="button"
                style={{ ...styles.bookButton, width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                onClick={handleBookingSubmit}
              >
                <FaCreditCard />
                {t('confirmBooking')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CategoriesView = () => {
  return (
    <div style={styles.section}>
      <div style={styles.container}>
        <button style={styles.backButton} onClick={() => handleNavigation('home')}>
          <FaArrowLeft size={16} />
          {language === 'en' ? 'Back to Home' : 'ወደ መነሻ ተመለስ'}
        </button>

        <h2 style={styles.sectionTitle}>{t('allCategories')}</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {categories.filter(cat => cat.id !== 'all').map(category => (
            <div 
              key={category.id}
              style={{
                background: darkMode ? '#1f2937' : 'white',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                border: darkMode ? '1px solid #374151' : 'none',
                transition: 'transform 0.2s',
                cursor: 'pointer'
              }}
              onClick={() => {
                setSelectedCategory(category.id);
                handleNavigation('home');
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#667eea' }}>
                {category.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: darkMode ? 'white' : '#1a202c' }}>
                {category.name}
              </h3>
              <p style={{ color: darkMode ? '#9ca3af' : '#718096' }}>
                {language === 'en' 
                  ? `Discover amazing ${category.name.toLowerCase()} events near you`
                  : `በአካባቢዎ የሚገኙ አስደናቂ ${category.name} ክስተቶችን ይፈልጉ`
                }
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

  // OrganizersView Component
  const OrganizersView = () => {
    return (
      <div style={styles.section}>
        <div style={styles.container}>
          <button style={styles.backButton} onClick={() => handleNavigation('home')}>
            <FaArrowLeft size={16} />
            {language === 'en' ? 'Back to Home' : 'ወደ መነሻ ተመለስ'}
          </button>

          <h2 style={styles.sectionTitle}>{t('popularOrganizers')}</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {mockOrganizers.map(organizer => (
              <div 
                key={organizer.id}
                style={{ background: darkMode ? '#1f2937' : 'white', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}
              >
                <img src={organizer.image} alt={organizer.name} style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: darkMode ? 'white' : '#1a202c' }}>
                  {language === 'en' ? organizer.name : organizer.nameAm}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <FaStar color="#f6ad55" />
                  <span style={{ fontWeight: 'bold' }}>{organizer.rating}</span>
                  <span style={{ color: darkMode ? '#9ca3af' : '#718096' }}>
                    ({organizer.totalEvents} {t('eventsHosted')})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Footer Component
  const Footer = () => {
    return (
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <FaCalendarAlt size={24} />
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>EventBook</span>
              </div>
              <p style={{ lineHeight: '1.6', opacity: 0.8 }}>
                {language === 'en' 
                  ? 'Your premier destination for discovering and booking amazing events.'
                  : 'አስደናቂ ክስተቶችን ለማግኘት እና ለማሰራየት የሚያገለግል ዋና መድረክዎ።'
                }
              </p>
            </div>
            
            <div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{t('quickLinks')}</h4>
              <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
                <li><a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>{t('aboutUs')}</a></li>
                <li><a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>{t('blog')}</a></li>
                <li><a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>{t('contact')}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{t('company')}</h4>
              <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2' }}>
                <li><a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>{t('privacyPolicy')}</a></li>
                <li><a href="#" style={{ color: 'white', opacity: 0.8, textDecoration: 'none' }}>{t('termsOfService')}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{t('followUs')}</h4>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <a href="#" style={{ color: 'white', opacity: 0.8 }}><FaFacebook size={20} /></a>
                <a href="#" style={{ color: 'white', opacity: 0.8 }}><FaTwitter size={20} /></a>
                <a href="#" style={{ color: 'white', opacity: 0.8 }}><FaInstagram size={20} /></a>
              </div>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', marginTop: '2rem', paddingTop: '2rem', textAlign: 'center', opacity: 0.8 }}>
            <p>&copy; 2024 EventBook. {language === 'en' ? 'All rights reserved.' : 'ሁሉም መብቶች የተጠበቁ ናቸው።'}</p>
          </div>
        </div>
      </footer>
    );
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'event-detail':
        return <EventDetailView />;
      
      case 'booking':
        return <BookingFormView />;
      
      case 'categories':
        return <CategoriesView />;
      
      case 'organizers':
        return <OrganizersView />;
      
      default:
        return (
          <>
            <Hero />
            <EventGrid />
          </>
        );
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      background: darkMode ? '#111827' : '#f8fafc',
      color: darkMode ? 'white' : '#333'
    }}>
      <Header />
      <main style={{ flex: 1 }}>
        {renderCurrentView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
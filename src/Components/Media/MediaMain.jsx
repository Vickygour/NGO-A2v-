'use client';
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Play, Clock, Share2, ExternalLink } from 'lucide-react';
import img1 from '../../assets/NGOQW.jpg';
import img2 from '../../assets/Imgeeg.jpg';
import img3 from '../../assets/ImgA.jpg';
import img4 from '../../assets/01-NGO.jpg';
import img5 from '../../assets/NGO!@SS.jpg';
import img6 from '../../assets/FFFHBJE.jpg';
import img7 from '../../assets/Qwerty.jpg';
import img8 from '../../assets/Plgko.jpg';
import img9 from '../../assets/Axfjjf.jpg';
import img10 from '../../assets/Axfffj.jpg';
import img11 from '../../assets/opopp.jpg';
import img12 from '../../assets/IMG-20250911-WA0022.jpg';
import img13 from '../../assets/IMG-20250911-WA0023.jpg';
import img14 from '../../assets/IMG-20250911-WA0025.jpg';
import img15 from '../../assets/IMG-20250911-WA0029.jpg';
import img16 from '../../assets/IMG-20250911-WA0030.jpg';
import img17 from '../../assets/IMG-20250911-WA0032.jpg';
import img18 from '../../assets/IMG-20250911-WA0034.jpg';
import img19 from '../../assets/IMG-20250911-WA0036.jpg';
import img20 from '../../assets/IMG-20250911-WA0037.jpg';
import img21 from '../../assets/IMG-20250911-WA0038.jpg';
import img22 from '../../assets/IMG-20250911-WA0039.jpg';
import img23 from '../../assets/IMG-20250911-WA0040.jpg';
import img24 from '../../assets/IMG-20250911-WA0041.jpg';
import img25 from '../../assets/Marriage-Assistance-for-Underprivileged-Women.jpg';

// ---------------- VIDEO DATA ----------------
const VIDEOS = [
  {
    id: 1,
    title: 'गौशाला सेवा - गाय की देखभाल',
    description:
      'हमारी एनजीओ की गौशाला में विभिन्न नस्ल की गायों की सेवा और देखभाल। रामफल यादव जी और उमेद पहलवान जी के साथ गौ सेवा में समर्पित कार्य।',
    youtubeId: '-8uy5icJBVk',
    duration: '1:21',
    category: 'Animal Welfare',
    uploadDate: 'Mar 09, 2025',
    views: '1.2K',
    thumbnail: `https://img.youtube.com/vi/-8uy5icJBVk/maxresdefault.jpg`,
    tags: ['गौशाला', 'गाय सेवा', 'Animal Care', 'Volunteer Work'],
  },
  {
    id: 2,
    title: 'हनुमान जी की वानरसेना',
    description:
      'धार्मिक और सांस्कृतिक कार्यक्रम - हनुमान जी की वानरसेना के माध्यम से समुदायिक एकता और धर्म प्रचार।',
    youtubeId: '0HQoOMeFdfA',
    duration: '0:26',
    category: 'Community Service',
    uploadDate: 'May 14, 2025',
    views: '847',
    thumbnail: `https://img.youtube.com/vi/0HQoOMeFdfA/maxresdefault.jpg`,
    tags: ['धर्म', 'हनुमान जी', 'Cultural', 'Community'],
  },
  {
    id: 3,
    title: 'राष्ट्रीय अध्यक्ष राजीव कुमार - NGO की सेवा',
    description:
      'Helping People Foundation के राष्ट्रीय अध्यक्ष राजीव कुमार जी का संदेश और NGO की सामुदायिक सेवा का परिचय।',
    youtubeId: '1-7Oqv2I7EI',
    duration: '1:00',
    category: 'Education',
    uploadDate: 'May 13, 2025',
    views: '1.5K',
    thumbnail: `https://img.youtube.com/vi/1-7Oqv2I7EI/maxresdefault.jpg`,
    tags: ['अध्यक्ष', 'Foundation', 'Message', 'Leadership'],
  },
  {
    id: 4,
    title: 'सामुदायिक स्वास्थ्य सेवा',
    description:
      'स्वास्थ्य शिविर और चिकित्सा सहायता कार्यक्रम - गरीब और जरूरतमंद लोगों के लिए निःशुल्क स्वास्थ्य सेवा।',
    youtubeId: 'OxQTI3HCtnA',
    duration: '2:30',
    category: 'Healthcare',
    uploadDate: 'Apr 20, 2025',
    views: '923',
    thumbnail: `https://img.youtube.com/vi/OxQTI3HCtnA/maxresdefault.jpg`,
    tags: ['स्वास्थ्य', 'Medical Camp', 'Health', 'Service'],
  },
  {
    id: 5,
    title: 'आपदा राहत कार्य',
    description:
      'प्राकृतिक आपदा के समय राहत सामग्री वितरण और आपातकालीन सहायता कार्यक्रम।',
    youtubeId: 'TjdtY04hFws',
    duration: '1:45',
    category: 'Relief Work',
    uploadDate: 'Apr 10, 2025',
    views: '1.8K',
    thumbnail: `https://img.youtube.com/vi/TjdtY04hFws/maxresdefault.jpg`,
    tags: ['आपदा राहत', 'Disaster Relief', 'Emergency', 'Help'],
  },
  {
    id: 6,
    title: 'शिक्षा सहायता और छात्रवृत्ति',
    description:
      'गरीब बच्चों के लिए शैक्षिक सामग्री वितरण, छात्रवृत्ति प्रदान और शिक्षा प्रोत्साहन कार्यक्रम।',
    youtubeId: 'GP8tudRP6SI',
    duration: '2:15',
    category: 'Education',
    uploadDate: 'Mar 25, 2025',
    views: '1.3K',
    thumbnail: `https://img.youtube.com/vi/GP8tudRP6SI/maxresdefault.jpg`,
    tags: ['शिक्षा', 'Education', 'Scholarship', 'Children'],
  },
];


const VIDEO_CATEGORIES = [
  'All',
  'Animal Welfare',
  'Community Service',
  'Education',
  'Healthcare',
  'Relief Work',
];

// ---------------- IMAGE DATA ----------------
const GALLERY = [
  {
    id: 1,
    srcSmall:img1,
    srcLarge:img1,
    alt: 'Health camp — free checkups',
    program: 'Healthcare',
    year: 2024,
    location: 'Delhi',
    __key: '1-0',
  },

  {
    id: 2,
    srcSmall:
      img2,
    srcLarge:
      img2,
    alt: 'Back-to-school kit distribution',
    program: 'Education',
    year: 2023,
    location: 'Jaipur',
    __key: '2-1',
  },

  {
    id: 3,
    srcSmall:
      img3,
    srcLarge:
      img3,
    alt: 'Community education drive',
    program: 'Education',
    year: 2023,
    location: 'Mumbai',
    __key: '3-2',
  },

  {
    id: 4,
    srcSmall:
      img4,
    srcLarge:
      img4,
    alt: 'Foundation activities in Delhi',
    program: 'Relief',
    year: 2023,
    location: 'Delhi',
    __key: '4-3',
  },

  {
    id: 5,
    srcSmall:
      img5,
    srcLarge:
      img5,
    alt: 'Community gathering',
    program: 'Education',
    year: 2023,
    location: 'Jaipur',
    __key: '5-4',
  },

  {
    id: 6,
    srcSmall:
      img6,
    srcLarge:
      img6,
    alt: 'Educational support program',
    program: 'Education',
    year: 2023,
    location: 'Bangalore',
    __key: '6-5',
  },

  {
    id: 7,
    srcSmall:
      img7,
    srcLarge:
      img7,
    alt: 'NGO awareness event',
    program: 'Education',
    year: 2023,
    location: 'Chennai',
    __key: '7-6',
  },

  {
    id: 8,
    srcSmall:
      img8,
    srcLarge:
      img8,
    alt: 'Marriage assistance program',
    program: 'Livelihood',
    year: 2023,
    location: 'Kolkata',
    __key: '8-7',
  },

  {
    id: 9,
    srcSmall:
      img9,
    srcLarge:
      img9,
    alt: 'Youth empowerment program',
    program: 'Education',
    year: 2023,
    location: 'Pune',
    __key: '9-8',
  },

  {
    id: 10,
    srcSmall:
      img10,
    srcLarge:
      img10,
    alt: 'Community outreach program',
    program: 'Relief',
    year: 2023,
    location: 'Hyderabad',
    __key: '10-9',
  },

  {
    id: 11,
    srcSmall:
      img11,
    srcLarge:
      img11,
    alt: 'Educational material distribution',
    program: 'Education',
    year: 2023,
    location: 'Ahmedabad',
    __key: '11-10',
  },

  {
    id: 12,
    srcSmall:
      img12,
    srcLarge:
        img12,
    alt: 'Skill development workshop',
    program: 'Livelihood',
    year: 2024,
    location: 'Surat',
    __key: '12-11',
  },

  {
    id: 13,
    srcSmall:
     img13,
    srcLarge:
     img13,
    alt: 'Healthcare awareness camp',
    program: 'Healthcare',
    year: 2024,
    location: 'Indore',
    __key: '13-12',
  },

  {
    id: 14,
    srcSmall:
     img14,
    srcLarge:
     img14,
    alt: 'Medical checkup camp',
    program: 'Healthcare',
    year: 2024,
    location: 'Lucknow',
    __key: '14-13',
  },

  {
    id: 15,
    srcSmall:
      img15,
    srcLarge:
     img15,
    alt: 'Community health program',
    program: 'Healthcare',
    year: 2025,
    location: 'Bhopal',
    __key: '15-14',
  },

  {
    id: 16,
    srcSmall:
    img16,
    srcLarge:
    img16,
    alt: 'Educational workshop',
    program: 'Education',
    year: 2025,
    location: 'Patna',
    __key: '16-15',
  },

  {
    id: 17,
    srcSmall:
      img17,
    srcLarge:
      img17,
    alt: 'Relief distribution drive',
    program: 'Relief',
    year: 2025,
    location: 'Kanpur',
    __key: '17-16',
  },

  {
    id: 18,
    srcSmall:
     img18,
    srcLarge:
      img18,
    alt: 'Women empowerment program',
    program: 'Livelihood',
    year: 2025,
    location: 'Nagpur',
    __key: '18-17',
  },

  {
    id: 19,
    srcSmall:
      img19,
    srcLarge:
      img19,
    alt: 'Vocational training session',
    program: 'Livelihood',
    year: 2025,
    location: 'Ghaziabad',
    __key: '19-18',
  },

  {
    id: 20,
    srcSmall:
      img20,
    srcLarge:
    img20,
    alt: 'Community meeting',
    program: 'Education',
    year: 2025,
    location: 'Faridabad',
    __key: '20-19',
  },

  {
    id: 21,
    srcSmall:
      img21,
    srcLarge:
      img21,
    alt: 'Health awareness campaign',
    program: 'Healthcare',
    year: 2025,
    location: 'Meerut',
    __key: '21-20',
  },

  {
    id: 22,
    srcSmall:
      img22,
    srcLarge:
      img22,
    alt: 'Educational support initiative',
    program: 'Education',
    year: 2025,
    location: 'Agra',
    __key: '22-21',
  },

  {
    id: 23,
    srcSmall:
      img23,
    srcLarge:
      img23,
    alt: 'Field work documentation',
    program: 'Relief',
    year: 2025,
    location: 'Varanasi',
    __key: '23-22',
  },

  {
    id: 24,
    srcSmall:
      img24,
    srcLarge:
      img24,
    alt: 'Community engagement program',
    program: 'Education',
    year: 2025,
    location: 'Allahabad',
    __key: '24-23',
  },

  {
    id: 25,
    srcSmall:
      img25,
    srcLarge:
      img25,
    alt: 'Outreach activity',
    program: 'Relief',
    year: 2025,
    location: 'Bareilly',
    __key: '25-24',
  },

  {
    id: 26,
    srcSmall:
      img1,
    srcLarge:
      img1,
    alt: 'Healthcare camp setup',
    program: 'Healthcare',
    year: 2025,
    location: 'Moradabad',
    __key: '26-25',
  },

  {
    id: 27,
    srcSmall:
      img2,
    srcLarge:
      img2,
    alt: 'Team coordination meeting',
    program: 'Education',
    year: 2025,
    location: 'Aligarh',
    __key: '27-26',
  },

  {
    id: 28,
    srcSmall:
      img3,
    srcLarge:
      img3,
    alt: 'Livelihood training program',
    program: 'Livelihood',
    year: 2025,
    location: 'Saharanpur',
    __key: '28-27',
  },

  {
    id: 29,
    srcSmall:
      img4,
    srcLarge:
      img4,
    alt: 'Community development workshop',
    program: 'Education',
    year: 2025,
    location: 'Muzaffarnagar',
    __key: '29-28',
  },

  {
    id: 30,
    srcSmall:
     img5,
    srcLarge:
     img5,
    alt: 'Emergency relief distribution',
    program: 'Relief',
    year: 2025,
    location: 'Bulandshahr',
    __key: '30-29',
  },

  {
    id: 31,
    srcSmall:
      img6,
    srcLarge:
      img6,
    alt: 'Medical assistance program',
    program: 'Healthcare',
    year: 2025,
    location: 'Hapur',
    __key: '31-30',
  },

  {
    id: 32,
    srcSmall:
      img7,
    srcLarge:
      img7,
    alt: 'Skills development session',
    program: 'Livelihood',
    year: 2025,
    location: 'Rampur',
    __key: '32-31',
  },

  {
    id: 33,
    srcSmall:
      img8,
    srcLarge:
      img8,
    alt: 'Educational material handout',
    program: 'Education',
    year: 2025,
    location: 'Shahjahanpur',
    __key: '33-32',
  },

  {
    id: 34,
    srcSmall:
      img9,
    srcLarge:
      img9,
    alt: 'Community health check',
    program: 'Healthcare',
    year: 2025,
    location: 'Hardoi',
    __key: '34-33',
  },

  {
    id: 35,
    srcSmall:
      img10,
    srcLarge:
      img10,
    alt: 'Relief camp coordination',
    program: 'Relief',
    year: 2025,
    location: 'Sitapur',
    __key: '35-34',
  },

  {
    id: 36,
    srcSmall:
      img11,
    srcLarge:
      img11,
    alt: 'Training workshop',
    program: 'Livelihood',
    year: 2025,
    location: 'Lakhimpur',
    __key: '36-35',
  },

  {
    id: 37,
    srcSmall:
      img12,
    srcLarge:
      img12,
    alt: 'Educational outreach program',
    program: 'Education',
    year: 2025,
    location: 'Kheri',
    __key: '37-36',
  },

  {
    id: 38,
    srcSmall:
     img13,
    srcLarge:
     img13,
    alt: 'Healthcare service delivery',
    program: 'Healthcare',
    year: 2025,
    location: 'Bahraich',
    __key: '38-37',
  },

  {
    id: 39,
    srcSmall:
      img14,
    srcLarge:
      img14,
    alt: 'Community support initiative',
    program: 'Relief',
    year: 2025,
    location: 'Gonda',
    __key: '39-38',
  },

  {
    id: 40,
    srcSmall:
      img15,
    srcLarge:
      img15,
    alt: 'Vocational skill training',
    program: 'Livelihood',
    year: 2025,
    location: 'Balrampur',
    __key: '40-39',
  },

  {
    id: 41,
    srcSmall:
      img16,
    srcLarge:
      img16,
    alt: 'Educational resource sharing',
    program: 'Education',
    year: 2025,
    location: 'Shrawasti',
    __key: '41-40',
  },

  {
    id: 42,
    srcSmall:
     img17,
    srcLarge:
     img17,
    alt: 'Health monitoring camp',
    program: 'Healthcare',
    year: 2025,
    location: 'Siddharthnagar',
    __key: '42-41',
  },

  {
    id: 43,
    srcSmall:
      img18,
    srcLarge:
      img18,
    alt: 'Emergency assistance program',
    program: 'Relief',
    year: 2025,
    location: 'Basti',
    __key: '43-42',
  },

  {
    id: 44,
    srcSmall:
     img19,
    srcLarge:
     img19,
    alt: 'Livelihood support program',
    program: 'Livelihood',
    year: 2025,
    location: 'Gorakhpur',
    __key: '44-43',
  },

  {
    id: 45,
    srcSmall:
      img20,
    srcLarge:
      img20,
    alt: 'Team meeting documentation',
    program: 'Education',
    year: 2025,
    location: 'Deoria',
    __key: '45-44',
  },

  {
    id: 46,
    srcSmall:
      img21,
    srcLarge:
      img21,
    alt: 'Final coordination meeting',
    program: 'Relief',
    year: 2025,
    location: 'Kushinagar',
    __key: '46-45',
  },
];

const PROGRAMS = ['All', 'Healthcare', 'Education', 'Relief', 'Livelihood'];
const YEARS = ['All', 2025, 2024, 2023, 2022, 2021];

const cx = (...c) => c.filter(Boolean).join(' ');

// ---------------- VIDEO COMPONENTS ----------------

// YouTube Video Player Modal
const VideoModal = ({ isOpen, onClose, video }) => {
  if (!isOpen || !video) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white hover:text-gray-300 text-2xl"
        >
          ×
        </button>

        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <h3 className="text-white text-lg font-semibold mb-2">
            {video.title}
          </h3>
          <p className="text-gray-300 text-sm">{video.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span>{video.views} views</span>
            <span>{video.uploadDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Video Card Component
const VideoCard = ({ video, onPlay, onShare }) => {
  return (
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Play Button Overlay */}
        <div
          className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
          onClick={() => onPlay(video)}
        >
          <div className="bg-red-600 rounded-full p-4 hover:bg-red-700 transition-colors">
            <Play className="w-6 h-6 text-white ml-1" fill="white" />
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {video.duration}
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
          {video.category}
        </div>
      </div>

      {/* Video Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm">
          {video.title}
        </h3>
        <p className="text-gray-600 text-xs mb-3 line-clamp-2">
          {video.description}
        </p>

        {/* Video Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>{video.views} views</span>
          <span>{video.uploadDate}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {video.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPlay(video)}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-3 h-3" fill="white" />
            Watch Now
          </button>
          <button
            onClick={() => onShare(video)}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors"
            title="Open in YouTube"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Video Category Filters
const VideoCategoryFilters = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => (
  <div className="flex flex-wrap justify-center gap-2 mb-8">
    {categories.map((category) => (
      <button
        key={category}
        onClick={() => onCategoryChange(category)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          activeCategory === category
            ? 'bg-red-600 text-white'
            : 'bg-white text-gray-700 border border-gray-300 hover:border-red-600 hover:text-red-600'
        }`}
      >
        {category}
      </button>
    ))}
  </div>
);

// Video Gallery Component
const VideoGallery = () => {
  const [activeVideoCategory, setActiveVideoCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Filter videos by category
  const filteredVideos =
    activeVideoCategory === 'All'
      ? VIDEOS
      : VIDEOS.filter((video) => video.category === activeVideoCategory);

  const handlePlayVideo = useCallback((video) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  }, []);

  const handleCloseVideoModal = useCallback(() => {
    setIsVideoModalOpen(false);
    setSelectedVideo(null);
  }, []);

  const handleShare = useCallback((video) => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: video.description,
        url: `https://www.youtube.com/watch?v=${video.youtubeId}`,
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(
        `${video.title} - https://www.youtube.com/watch?v=${video.youtubeId}`,
      );
      alert('Link copied to clipboard!');
    }
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Impact Stories
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            देखिए हमारे काम की कहानियाँ और जानिए कैसे हम समुदाय के साथ मिलकर
            सकारात्मक बदलाव ला रहे हैं।
          </p>
        </div>

        {/* Video Category Filters */}
        <VideoCategoryFilters
          categories={VIDEO_CATEGORIES}
          activeCategory={activeVideoCategory}
          onCategoryChange={setActiveVideoCategory}
        />

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={handlePlayVideo}
              onShare={handleShare}
            />
          ))}
        </div>

        {/* No videos message */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No videos found in this category.</p>
          </div>
        )}

      
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={handleCloseVideoModal}
        video={selectedVideo}
      />
    </section>
  );
};

// ---------------- IMAGE GALLERY COMPONENTS ----------------

// Image Gallery Filters
const GalleryFilters = ({ program, setProgram, year, setYear }) => (
  <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-6">
    <div className="flex flex-wrap gap-2">
      {PROGRAMS.map((p) => (
        <button
          key={p}
          onClick={() => setProgram(p)}
          className={cx(
            'px-3 py-1.5 rounded-full text-sm border transition-colors',
            program === p
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white text-blue-700 border-blue-200 hover:border-blue-400',
          )}
        >
          {p}
        </button>
      ))}
    </div>
    <select
      value={year}
      onChange={(e) => setYear(e.target.value)}
      className="ml-1 px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {YEARS.map((y) => (
        <option key={y} value={y}>
          {y}
        </option>
      ))}
    </select>
  </div>
);

// Image Lightbox
const Lightbox = ({ open, onClose, items, index, setIndex }) => {
  if (!open || !items.length) return null;

  const safeIndex = ((index % items.length) + items.length) % items.length;
  const item = items[safeIndex];

  const onKey = useCallback(
    (e) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft')
        setIndex((prev) => (prev - 1 + items.length) % items.length);
    },
    [open, items.length, onClose, setIndex],
  );

  useEffect(() => {
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : prevOverflow;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onKey, open]);

  const closeOnBackdrop = () => onClose();
  const stop = (e) => e.stopPropagation();

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 flex items-center justify-center p-4 md:p-6"
      onClick={closeOnBackdrop}
      style={{
        zIndex: 2147483647,
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(1px)',
        pointerEvents: 'auto',
      }}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl"
        style={{ zIndex: 2147483648 }}
      >
        ×
      </button>

      <div
        className="w-full max-w-6xl grid md:grid-cols-[2fr_1fr] gap-4 items-start"
        onClick={stop}
        style={{ position: 'relative' }}
      >
        <div className="bg-black rounded-xl overflow-hidden">
          <img
            src={item.srcLarge || item.srcSmall}
            alt={item.alt}
            className="w-full h-[70vh] object-contain select-none"
            draggable={false}
          />
        </div>

        <div className="text-white">
          <h3 className="text-lg md:text-xl font-semibold">{item.alt}</h3>
          <div className="mt-2 text-white/80 text-sm">
            <p>
              <span className="text-white">Program:</span> {item.program}
            </p>
            <p>
              <span className="text-white">Year:</span> {item.year}
            </p>
            {item.location && (
              <p>
                <span className="text-white">Location:</span> {item.location}
              </p>
            )}
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() =>
                setIndex((prev) => (prev - 1 + items.length) % items.length)
              }
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              ← Prev
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % items.length)}
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Masonry Grid
const MasonryGrid = ({ items, onOpen }) => (
  <div className="relative columns-2 sm:columns-3 lg:columns-4 gap-3 md:gap-4">
    {items.map((it, idx) => (
      <figure
        key={`${it.id}-${idx}`}
        className="mb-3 md:mb-4 break-inside-avoid rounded-xl overflow-hidden shadow-[0_6px_18px_rgba(15,23,42,0.08)]
                   relative group cursor-pointer"
        onClick={() => onOpen(idx)}
        style={{ pointerEvents: 'auto' }}
      >
        <img
          src={it.srcSmall}
          alt={it.alt}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <figcaption
          className="absolute bottom-0 left-0 right-0 p-2 text-[12px] text-white/0 group-hover:text-white
                               bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100
                               transition-opacity"
        >
          {it.program} • {it.year}
          {it.location ? ` • ${it.location}` : ''}
        </figcaption>
      </figure>
    ))}
  </div>
);

// Image Gallery Block
// Optimized GalleryBlock Component
const GalleryBlock = () => {
  const [program, setProgram] = useState('All');
  const [year, setYear] = useState('All');
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    return GALLERY.filter(
      (g) =>
        (program === 'All' || g.program === program) &&
        (year === 'All' || String(g.year) === String(year)),
    );
  }, [program, year]);

  // Optimized open handler
  const openAt = useCallback((i) => {
    if (!filtered.length) return;
    const safe = Math.max(0, Math.min(i, filtered.length - 1));
    setIndex(safe);
    setOpen(true);
  }, [filtered.length]);

  // Optimized close handler
  const close = useCallback(() => {
    setOpen(false);
    // Add a small delay to prevent any race conditions
    setTimeout(() => {
      setIndex(0);
    }, 100);
  }, []);

  // Reset index when filters change
  useEffect(() => {
    if (open && index >= filtered.length) {
      setIndex(0);
    }
  }, [filtered.length, index, open]);

  return (
    <section className="w-full bg-[#FFFCF7] pb-14 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <GalleryFilters
          program={program}
          setProgram={setProgram}
          year={year}
          setYear={setYear}
        />
        {!filtered.length ? (
          <div className="text-center text-slate-500 py-10">
            No images found for current filters.
          </div>
        ) : (
          <MasonryGrid items={filtered} onOpen={openAt} />
        )}
      </div>
      
      {/* Only render Lightbox when open */}
      {open && (
        <Lightbox
          open={open}
          onClose={close}
          items={filtered}
          index={index}
          setIndex={setIndex}
        />
      )}
    </section>
  );
};

// ---------------- MAIN COMPONENT ----------------
const MediaMain = () => {
  return (
    <>
      {/* Header Section */}
      <section className="w-full bg-[#FFFCF7] py-10 md:py-14 mt-25">
        <div className="max-w-6xl mx-auto px-5 md:px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-blue-800 tracking-tight">
            Moments That Inspire
          </h2>
          <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-slate-600 max-w-5xl mx-auto">
            Helping People Foundation believes in real action. Every picture and
            video here tells a story of change, hope, and dedication. These
            moments inspire us to continue our journey of serving the people.
          </p>
        </div>
      </section>

      {/* Image Gallery Section */}
      <GalleryBlock />

      {/* Video Gallery Section */}
      <VideoGallery />
    </>
  );
};

export default MediaMain;

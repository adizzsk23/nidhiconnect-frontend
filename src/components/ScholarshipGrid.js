import React, { useState } from 'react';
import './ScholarshipGrid.css';
import ScholarshipCard from './ScholarshipCard';

const ScholarshipGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const scholarships = [
    { 
      id: 1, 
      name: "Pre-Matric Scholarship for SC Students", 
      eligibility: "SC students of Class IX & X, income ≤ ₹2.5 lakh", 
      benefits: "₹225–₹525 per month + books",
      applyLink: "https://example.com/pre-matric-sc"
    },
    { 
      id: 2, 
      name: "Post-Matric Scholarship for SC Students", 
      eligibility: "SC students Class XI onwards, income ≤ ₹2.5 lakh", 
      benefits: "Full tuition fees + stipend ₹230–₹1200",
      applyLink: "https://example.com/post-matric-sc"
    },
    { 
      id: 3, 
      name: "Top Class Education Scheme", 
      eligibility: "SC students in top institutions, income ≤ ₹8 lakh", 
      benefits: "Tuition + living expenses + books/laptop",
      applyLink: "https://example.com/top-class-education"
    },
    { 
      id: 4, 
      name: "NMMS (National Means-cum-Merit Scholarship)", 
      eligibility: "Meritorious students from Class IX–XII, income ≤ ₹1.5 lakh", 
      benefits: "₹12,000 per year",
      applyLink: "https://example.com/nmms"
    },
    { 
      id: 5, 
      name: "Central Sector Scheme (College & University)", 
      eligibility: "Top 20% in Class XII boards, income ≤ ₹4.5 lakh", 
      benefits: "₹10,000 per year (UG), ₹20,000 per year (PG)",
      applyLink: "https://example.com/central-sector"
    },
    { 
      id: 6, 
      name: "AICTE Pragati Scholarship (Girls)", 
      eligibility: "Girls in technical education, 2 per family, income ≤ ₹8 lakh", 
      benefits: "₹50,000 per year",
      applyLink: "https://example.com/aicte-pragati"
    },
    { 
      id: 7, 
      name: "AICTE Saksham Scholarship", 
      eligibility: "Differently abled students ≥40% disability, income ≤ ₹8 lakh", 
      benefits: "₹50,000 per year",
      applyLink: "https://example.com/aicte-saksham"
    },
    { 
      id: 8, 
      name: "Pre-Matric Scholarship (Minority)", 
      eligibility: "Minority students Class I–X, income ≤ ₹1 lakh", 
      benefits: "₹100–₹600 per month + fees",
      applyLink: "https://example.com/pre-matric-minority"
    },
    { 
      id: 9, 
      name: "Post-Matric Scholarship (Minority)", 
      eligibility: "Minority students Class XI–PhD, income ≤ ₹2 lakh", 
      benefits: "₹380–₹1200 per month + fees",
      applyLink: "https://example.com/post-matric-minority"
    },
    { 
      id: 10, 
      name: "Merit-cum-Means (Minority)", 
      eligibility: "Minority UG/PG students, income ≤ ₹2.5 lakh", 
      benefits: "₹20,000 per year or actual fee + maintenance allowance",
      applyLink: "https://example.com/merit-cum-means"
    },
    { 
      id: 11, 
      name: "Special Scheme for J&K/Ladakh", 
      eligibility: "Students from J&K/Ladakh studying outside, recognized institutions", 
      benefits: "₹30,000–₹1.25 lakh per year",
      applyLink: "https://example.com/jk-ladakh-scheme"
    },
    { 
      id: 12, 
      name: "NEC Merit Scholarship (NER)", 
      eligibility: "Students from North-Eastern states, income ≤ ₹8 lakh", 
      benefits: "₹20,000 per year (UG), ₹22,000 per year (PG/Professional)",
      applyLink: "https://example.com/nec-merit-ner"
    },
    { 
      id: 13, 
      name: "Financial Assistance for Beedi/Cine/IOMC/LSDM Workers' Children", 
      eligibility: "Children of registered workers, Class I–PG", 
      benefits: "₹250–₹1,000 per month",
      applyLink: "https://example.com/beedi-cine-assistance"
    },
  ];

  const categories = ["All", "SC", "Minority", "Girls", "Merit", "General"];

  const filteredScholarships = scholarships.filter(scholarship => {
    const matchesCategory = selectedCategory === "All" || 
      (selectedCategory === "SC" && scholarship.name.includes("SC")) ||
      (selectedCategory === "Minority" && scholarship.name.includes("Minority")) ||
      (selectedCategory === "Girls" && scholarship.name.includes("Girls")) ||
      (selectedCategory === "Merit" && (scholarship.name.includes("Merit") || scholarship.name.includes("NMMS"))) ||
      (selectedCategory === "General" && !scholarship.name.includes("SC") && !scholarship.name.includes("Minority") && !scholarship.name.includes("Girls"));
    
    const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.eligibility.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="scholarship-section">
      <div className="scholarship-container">
        <div className="section-header">
          <h2 className="section-title">Available Scholarships</h2>
          <p className="section-subtitle">
            Browse through our comprehensive list of scholarships and find the perfect match for your educational journey.
          </p>
        </div>

        <div className="filters-section">
          <div className="search-container">
            <div className="search-input-wrapper">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <input
                type="text"
                placeholder="Search scholarships..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="categories-container">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`category-badge ${selectedCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="scholarships-grid">
          {filteredScholarships.map((scholarship) => (
            <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
          ))}
        </div>

        {filteredScholarships.length === 0 && (
          <div className="no-results">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="no-results-icon">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <h3>No scholarships found</h3>
            <p>Try adjusting your search criteria or browse all scholarships.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ScholarshipGrid;
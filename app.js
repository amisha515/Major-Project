// Global state
let state = {
    ageLevel: 'age12',
    pages: [],
    currentPageIndex: 0,
    selectedRegion: null,
    ocrText: '',
    explanation: '',
    zoom: 1,
    settings: {
        highContrast: false,
        largeText: false,
        speed: 1.0
    }
};

// Demo data with better SVG images
const demoPages = [
    {
        id: 1,
        title: 'Photosynthesis',
        url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"%3E%3Cdefs%3E%3ClinearGradient id="skyGrad" x1="0%25" y1="0%25" x2="0%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%2387CEEB;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23E0F6FF;stop-opacity:1" /%3E%3C/linearGradient%3E%3ClinearGradient id="groundGrad" x1="0%25" y1="0%25" x2="0%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%238BC34A;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23689F38;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23skyGrad)" width="600" height="250"/%3E%3Crect y="250" fill="url(%23groundGrad)" width="600" height="150"/%3E%3Ccircle cx="500" cy="80" r="50" fill="%23FFD700" opacity="0.9"/%3E%3Ccircle cx="500" cy="80" r="55" fill="%23FFA500" opacity="0.3"/%3E%3Ctext x="500" y="90" text-anchor="middle" font-size="16" font-weight="bold" fill="%23FF6B00"%3ESUN%3C/text%3E%3Cpath d="M 480 80 L 460 70" stroke="%23FFD700" stroke-width="3"/%3E%3Cpath d="M 480 80 L 460 90" stroke="%23FFD700" stroke-width="3"/%3E%3Cpath d="M 520 80 L 540 70" stroke="%23FFD700" stroke-width="3"/%3E%3Cpath d="M 520 80 L 540 90" stroke="%23FFD700" stroke-width="3"/%3E%3Cpath d="M 500 60 L 500 40" stroke="%23FFD700" stroke-width="3"/%3E%3Cpath d="M 500 100 L 500 120" stroke="%23FFD700" stroke-width="3"/%3E%3Cellipse cx="200" cy="200" rx="40" ry="60" fill="%234CAF50"/%3E%3Cellipse cx="200" cy="180" rx="35" ry="50" fill="%2366BB6A"/%3E%3Crect x="195" y="240" width="10" height="40" fill="%238D6E63"/%3E%3Ctext x="300" y="40" font-size="28" font-weight="bold" fill="%232E7D32"%3EPhotosynthesis%3C/text%3E%3Ctext x="300" y="70" font-size="16" fill="%23424242"%3E6CO2 + 6H2O + Light%3C/text%3E%3Ctext x="300" y="95" font-size="20" fill="%23424242"%3E↓%3C/text%3E%3Ctext x="300" y="120" font-size="16" fill="%23424242"%3EC6H12O6 + 6O2%3C/text%3E%3Cpath d="M 450 100 Q 350 150 240 180" stroke="%23FFA726" stroke-width="3" fill="none" stroke-dasharray="5,5"/%3E%3Ctext x="350" y="140" font-size="14" fill="%23F57C00"%3ELight Energy%3C/text%3E%3Cpath d="M 240 200 Q 280 220 320 200" stroke="%234CAF50" stroke-width="3" fill="none"/%3E%3Ctext x="260" y="240" font-size="14" fill="%232E7D32"%3EO2 Released%3C/text%3E%3Cpath d="M 150 300 Q 180 280 200 260" stroke="%232196F3" stroke-width="3" fill="none"/%3E%3Ctext x="120" y="310" font-size="14" fill="%231976D2"%3EH2O from soil%3C/text%3E%3C/svg%3E',
        ocrText: 'Photosynthesis\n\n6CO2 + 6H2O → C6H12O6 + 6O2\n\nPhotosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar.'
    },
    {
        id: 2,
        title: 'Pythagorean Theorem',
        url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"%3E%3Cdefs%3E%3ClinearGradient id="bgGrad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23FFF9C4;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23FFF59D;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23bgGrad)" width="600" height="400"/%3E%3Ctext x="300" y="40" text-anchor="middle" font-size="32" font-weight="bold" fill="%23E65100"%3EPythagorean Theorem%3C/text%3E%3Cpath d="M 150 300 L 450 300 L 450 100 Z" fill="%23FFCCBC" stroke="%23BF360C" stroke-width="4"/%3E%3Cpath d="M 150 300 L 450 300" stroke="%23D84315" stroke-width="3"/%3E%3Cpath d="M 450 300 L 450 100" stroke="%23D84315" stroke-width="3"/%3E%3Cpath d="M 450 100 L 150 300" stroke="%23D84315" stroke-width="3"/%3E%3Crect x="440" y="290" width="20" height="20" fill="none" stroke="%23BF360C" stroke-width="2"/%3E%3Ctext x="300" y="330" text-anchor="middle" font-size="24" font-weight="bold" fill="%23D84315"%3Ea%3C/text%3E%3Ctext x="470" y="200" font-size="24" font-weight="bold" fill="%23D84315"%3Eb%3C/text%3E%3Ctext x="280" y="190" font-size="24" font-weight="bold" fill="%23D84315"%3Ec%3C/text%3E%3Crect x="100" y="320" width="100" height="60" fill="%23FFF3E0" stroke="%23FF6F00" stroke-width="2" rx="5"/%3E%3Ctext x="150" y="345" text-anchor="middle" font-size="18" font-weight="bold" fill="%23E65100"%3Ea² + b²%3C/text%3E%3Ctext x="150" y="365" text-anchor="middle" font-size="20" font-weight="bold" fill="%23E65100"%3E=%3C/text%3E%3Crect x="220" y="320" width="60" height="60" fill="%23FFF3E0" stroke="%23FF6F00" stroke-width="2" rx="5"/%3E%3Ctext x="250" y="355" text-anchor="middle" font-size="18" font-weight="bold" fill="%23E65100"%3Ec²%3C/text%3E%3Ccircle cx="150" cy="300" r="8" fill="%23FF5722"/%3E%3Ccircle cx="450" cy="300" r="8" fill="%23FF5722"/%3E%3Ccircle cx="450" cy="100" r="8" fill="%23FF5722"/%3E%3C/svg%3E',
        ocrText: 'Pythagorean Theorem\n\na² + b² = c²\n\nIn a right triangle, the square of the hypotenuse (c) equals the sum of squares of the other two sides (a and b).'
    },
    {
        id: 3,
        title: 'Water Cycle',
        url: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"%3E%3Cdefs%3E%3ClinearGradient id="skyGrad2" x1="0%25" y1="0%25" x2="0%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%2364B5F6;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23E1F5FE;stop-opacity:1" /%3E%3C/linearGradient%3E%3ClinearGradient id="oceanGrad" x1="0%25" y1="0%25" x2="0%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%230277BD;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%2301579B;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23skyGrad2)" width="600" height="300"/%3E%3Crect y="300" fill="url(%23oceanGrad)" width="600" height="100"/%3E%3Ctext x="300" y="35" text-anchor="middle" font-size="32" font-weight="bold" fill="%230277BD"%3EThe Water Cycle%3C/text%3E%3Ccircle cx="500" cy="100" r="45" fill="%23FFD54F"/%3E%3Ccircle cx="500" cy="100" r="50" fill="%23FFA726" opacity="0.3"/%3E%3Ctext x="500" y="108" text-anchor="middle" font-size="16" font-weight="bold" fill="%23F57C00"%3ESUN%3C/text%3E%3Cellipse cx="200" cy="120" rx="80" ry="50" fill="%23B0BEC5"/%3E%3Cellipse cx="220" cy="110" rx="60" ry="40" fill="%23CFD8DC"/%3E%3Cellipse cx="180" cy="115" rx="50" ry="35" fill="%23ECEFF1"/%3E%3Ctext x="200" y="125" text-anchor="middle" font-size="16" font-weight="bold" fill="%23455A64"%3ECloud%3C/text%3E%3Cpath d="M 180 160 L 180 240" stroke="%232196F3" stroke-width="3"/%3E%3Cpath d="M 200 165 L 200 245" stroke="%232196F3" stroke-width="3"/%3E%3Cpath d="M 220 160 L 220 240" stroke="%232196F3" stroke-width="3"/%3E%3Ctext x="250" y="200" font-size="16" font-weight="bold" fill="%231976D2"%3ERain%3C/text%3E%3Cpath d="M 300 320 Q 350 250 400 200" stroke="%2364B5F6" stroke-width="3" fill="none" stroke-dasharray="5,5"/%3E%3Ctext x="330" y="260" font-size="14" fill="%230277BD"%3EEvaporation%3C/text%3E%3Cpath d="M 450 130 Q 350 150 250 140" stroke="%23FFB74D" stroke-width="2" fill="none" stroke-dasharray="3,3"/%3E%3Ctext x="340" y="170" font-size="14" fill="%23F57C00"%3EHeat%3C/text%3E%3Cpath d="M 200 250 L 200 300" stroke="%232196F3" stroke-width="3"/%3E%3Ctext x="220" y="280" font-size="14" fill="%231976D2"%3EPrecipitation%3C/text%3E%3Cpath d="M 100 350 Q 150 340 200 350 Q 250 360 300 350 Q 350 340 400 350 Q 450 360 500 350" stroke="%2381D4FA" stroke-width="2" fill="none"/%3E%3Ctext x="300" y="340" text-anchor="middle" font-size="18" font-weight="bold" fill="%23E1F5FE"%3EOcean%3C/text%3E%3C/svg%3E',
        ocrText: 'Water Cycle\n\nThe water cycle shows how water moves from the ocean to the sky and back to Earth through evaporation, condensation, and precipitation.'
    }
];

// Mock explanations by age level
const mockExplanations = {
    age8: {
        photosynthesis: "Plants are like kitchens that use sunlight to cook their own food! 🌱☀️\n\nThey take:\n• Carbon dioxide from the air (CO2)\n• Water from the soil (H2O)\n• Sunlight from the sun\n\nAnd they make:\n• Sugar for food (C6H12O6)\n• Oxygen for us to breathe! (O2)\n\nIt's like magic, but it's science! The green color in leaves (called chlorophyll) helps them do this amazing trick.",
        pythagorean: "This is a math problem about triangles! 📐\n\nIn a right triangle (one with a square corner), there's a special rule:\n\nIf you square the two short sides and add them together, you get the square of the long side!\n\na² + b² = c²\n\nIt's like a magic formula that always works! You can use it to find missing sides of triangles.",
        water: "Water goes on an adventure! 💧☁️\n\n1. The sun heats up water in the ocean\n2. The water floats up into the sky as tiny droplets (evaporation)\n3. These droplets form clouds\n4. When clouds get heavy, water falls as rain\n5. Rain flows back to the ocean\n6. And the cycle starts again!\n\nIt's like water is going on a trip and coming back home!"
    },
    age12: {
        photosynthesis: "Photosynthesis is how plants make their own food using sunlight! 🌿\n\nThe Chemical Equation:\n6CO2 + 6H2O + light energy → C6H12O6 + 6O2\n\nWhat happens:\n• Plants absorb carbon dioxide from air through tiny holes in leaves\n• Roots absorb water from soil\n• Chlorophyll in leaves captures sunlight\n• This energy converts CO2 and H2O into glucose (sugar)\n• Oxygen is released as a byproduct\n\nWhy it matters:\n• Plants get energy to grow\n• We get oxygen to breathe\n• It's the foundation of most food chains",
        pythagorean: "The Pythagorean Theorem is a fundamental rule in geometry! 📊\n\nThe Formula: a² + b² = c²\n\nWhat it means:\n• In a right triangle (90° angle)\n• 'a' and 'b' are the two shorter sides\n• 'c' is the hypotenuse (longest side)\n• The sum of the squares of the two legs equals the square of the hypotenuse\n\nReal-world uses:\n• Construction and carpentry\n• Navigation and GPS\n• Computer graphics\n• Architecture\n\nExample: If a = 3 and b = 4, then c = 5 (because 9 + 16 = 25)",
        water: "The Water Cycle is Earth's natural recycling system! 🌍💧\n\nThe Process:\n\n1. Evaporation\n   • Sun heats water in oceans, lakes, rivers\n   • Water turns into water vapor (gas)\n   • Rises into the atmosphere\n\n2. Condensation\n   • Water vapor cools down\n   • Forms tiny droplets\n   • Creates clouds\n\n3. Precipitation\n   • Droplets combine and get heavy\n   • Falls as rain, snow, or hail\n\n4. Collection\n   • Water flows into streams and rivers\n   • Returns to oceans\n   • Cycle repeats\n\nImportance: Provides fresh water for all living things!"
    },
    age16: {
        photosynthesis: "Photosynthesis: Light-Dependent and Light-Independent Reactions 🔬\n\nOverall Equation:\n6CO2 + 6H2O + light energy → C6H12O6 + 6O2\n\nLight-Dependent Reactions (Thylakoid):\n• Photosystems I and II capture photons\n• Water molecules split (photolysis): 2H2O → 4H+ + 4e- + O2\n• Electron transport chain generates ATP\n• NADP+ reduced to NADPH\n\nCalvin Cycle (Stroma):\n• CO2 fixation by RuBisCO enzyme\n• ATP and NADPH used to reduce 3-PGA to G3P\n• Glucose synthesis from G3P molecules\n\nFactors Affecting Rate:\n• Light intensity\n• CO2 concentration\n• Temperature\n• Chlorophyll content",
        pythagorean: "Pythagorean Theorem: Geometric and Algebraic Proof 📐\n\nTheorem: a² + b² = c²\n\nGeometric Proof:\n• Consider a square with side length (a + b)\n• Area = (a + b)² = a² + 2ab + b²\n• Four right triangles inside, each with area ½ab\n• Central square has area c²\n• Therefore: a² + 2ab + b² = 4(½ab) + c²\n• Simplifying: a² + b² = c²\n\nApplications:\n• Distance formula in coordinate geometry\n• Trigonometric identities\n• Vector magnitude calculations\n• 3D geometry and spatial reasoning\n\nExtensions:\n• Law of Cosines generalizes for non-right triangles\n• Pythagorean triples: (3,4,5), (5,12,13), (8,15,17)",
        water: "The Hydrological Cycle: Earth's Water Distribution System 🌊\n\nPhase Transitions:\n\n1. Evaporation & Transpiration\n   • Latent heat of vaporization: 2.26 MJ/kg\n   • Driven by solar radiation (~23% of incoming energy)\n   • Transpiration from plants contributes 10% of atmospheric moisture\n\n2. Condensation\n   • Requires condensation nuclei (aerosols, dust)\n   • Dew point temperature determines onset\n   • Forms clouds at various altitudes\n\n3. Precipitation\n   • Collision-coalescence (warm clouds)\n   • Bergeron process (cold clouds)\n   • Annual global average: ~1000 mm\n\n4. Runoff & Infiltration\n   • Surface runoff depends on soil permeability\n   • Groundwater recharge\n   • Residence times vary: atmosphere (9 days), rivers (16 days), groundwater (1,400 years)\n\nClimate Impact: Regulates temperature, distributes heat energy globally"
    },
    adult: {
        photosynthesis: "Photosynthesis: Biochemical Energy Transduction 🧬\n\nNet Reaction:\n6CO2 + 12H2O + light → C6H12O6 + 6O2 + 6H2O\nΔG°' = +2,870 kJ/mol\n\nLight Reactions (Thylakoid Membrane):\n• PS II: P680 oxidation, water splitting via oxygen-evolving complex\n• Cytochrome b6f complex: proton pumping, Q-cycle\n• PS I: P700 reduction, ferredoxin-NADP+ reductase\n• ATP synthase: chemiosmotic coupling, ~3 ATP per 2 NADPH\n\nDark Reactions (Stroma):\n• RuBisCO catalyzes CO2 fixation (Km ~10 μM)\n• 3-phosphoglycerate reduction via glyceraldehyde-3-phosphate\n• Ribulose-1,5-bisphosphate regeneration\n• C3, C4, and CAM pathway variations\n\nQuantum Efficiency:\n• Theoretical maximum: 8-10 photons per CO2\n• Practical efficiency: 3-6% solar energy conversion\n\nRegulation:\n• Rubisco activase, light-dependent enzyme activation\n• Feedback inhibition by end products\n• Photorespiration under high O2/CO2 ratios",
        pythagorean: "Pythagorean Theorem: Foundations and Extensions 📊\n\nFundamental Statement:\nFor right triangle with legs a, b and hypotenuse c:\na² + b² = c²\n\nFormal Proof (Algebraic):\nConsider square ABCD with side (a+b)\nArea(ABCD) = (a+b)² = a² + 2ab + b²\nFour congruent right triangles, each area = ½ab\nInner square area = c²\nTherefore: a² + 2ab + b² = 4(½ab) + c²\nSimplifying: a² + b² = c² ∎\n\nGeneralizations:\n• Euclidean n-space: ||v||² = Σ(xi²)\n• Law of Cosines: c² = a² + b² - 2ab cos(C)\n• Minkowski space: s² = c²t² - x² - y² - z²\n\nApplications in Advanced Mathematics:\n• Metric spaces and distance functions\n• Fourier analysis and orthogonal functions\n• Quantum mechanics (Hilbert spaces)\n• General relativity (spacetime intervals)\n\nComputational Complexity:\n• Pythagorean triples generation: O(n) algorithms\n• Distance calculations: fundamental to computational geometry",
        water: "Global Hydrological Cycle: Thermodynamic and Geophysical Analysis 🌐\n\nQuantitative Overview:\n• Total water volume: 1.386 × 10⁹ km³\n• Ocean: 96.5%, Freshwater: 2.5%, Atmospheric: 0.001%\n• Annual precipitation: 505,000 km³\n• Evapotranspiration: 434,000 km³ (ocean), 71,000 km³ (land)\n\nThermodynamic Considerations:\n• Latent heat flux: major component of Earth's energy budget\n• Evaporation enthalpy: ΔHvap = 40.66 kJ/mol at 25°C\n• Clausius-Clapeyron relation governs vapor pressure\n• Atmospheric moisture capacity: ~7% increase per °C warming\n\nCloud Microphysics:\n• Köhler theory: droplet nucleation on hygroscopic aerosols\n• Critical supersaturation for activation\n• Collision-coalescence efficiency functions\n• Ice nucleation mechanisms: deposition, contact, immersion\n\nHydrological Modeling:\n• Water balance equation: dS/dt = P - ET - Q - I\n• Darcy's law for groundwater flow\n• Manning equation for surface runoff\n• Penman-Monteith for evapotranspiration\n\nClimate Feedbacks:\n• Water vapor: strongest positive feedback (~2 W/m²/K)\n• Cloud feedback: uncertain sign and magnitude\n• Ice-albedo feedback\n• Vegetation-precipitation coupling\n\nAnthropogenic Impacts:\n• ~4,000 km³/year freshwater withdrawal\n• Land use changes affect ET and runoff\n• Climate change altering precipitation patterns\n• Groundwater depletion in major aquifers"
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    checkFirstVisit();
});

// Enhanced file handling with real OCR support
async function handleFiles(files) {
    const fileArray = Array.from(files);
    let successCount = 0;
    
    for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const page = {
                    id: Date.now() + i,
                    title: file.name,
                    url: e.target.result,
                    ocrText: '',
                    file: file
                };
                addPage(page);
                successCount++;
                
                if (successCount === fileArray.length) {
                    showToast(`Successfully uploaded ${successCount} file(s)!`, 'success');
                }
            };
            reader.readAsDataURL(file);
        } else if (file.type === 'application/pdf') {
            showToast('PDF support: First page will be extracted', 'info');
            // For demo, treat as image
            const reader = new FileReader();
            reader.onload = (e) => {
                const page = {
                    id: Date.now() + i,
                    title: file.name,
                    url: e.target.result,
                    ocrText: '',
                    file: file
                };
                addPage(page);
                successCount++;
            };
            reader.readAsDataURL(file);
        }
    }
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('drop-zone').classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
}

function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('drop-zone').classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById('drop-zone').classList.remove('drag-over');
}

// Page management
function addPage(page) {
    state.pages.push(page);
    renderThumbnails();
    
    if (state.pages.length === 1) {
        selectPage(0);
        showMainContent();
    }
}

function showMainContent() {
    document.getElementById('hero-section').classList.add('hidden');
    document.getElementById('feature-cards').classList.add('hidden');
    document.getElementById('main-content-area').classList.remove('hidden');
}

function renderThumbnails() {
    const grid = document.getElementById('thumbnail-grid');
    grid.innerHTML = state.pages.map((page, index) => `
        <button class="thumbnail ${index === state.currentPageIndex ? 'selected' : ''}" 
                onclick="selectPage(${index})"
                aria-label="Page ${index + 1}: ${page.title}"
                aria-pressed="${index === state.currentPageIndex}">
            <div class="thumbnail-image-container">
                <img src="${page.url}" alt="" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22150%22%3E%3Crect fill=%22%23f3f4f6%22 width=%22200%22 height=%22150%22/%3E%3Ctext x=%22100%22 y=%2275%22 text-anchor=%22middle%22 font-size=%2216%22 fill=%22%236b7280%22%3E📄%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="thumbnail-label">
                <span class="thumbnail-number">Page ${index + 1}</span>
                <span class="thumbnail-title">${page.title.length > 15 ? page.title.substring(0, 15) + '...' : page.title}</span>
            </div>
        </button>
    `).join('');
}

function selectPage(index) {
    state.currentPageIndex = index;
    const page = state.pages[index];
    
    document.getElementById('page-image').src = page.url;
    document.getElementById('page-image').style.display = 'block';
    document.getElementById('no-page').style.display = 'none';
    document.getElementById('viewer-title').innerHTML = `<span>👁️</span> ${page.title || `Page ${index + 1}`}`;
    
    renderThumbnails();
    resetExplanation();
}

function resetExplanation() {
    document.getElementById('explanation-empty').classList.remove('hidden');
    document.getElementById('explanation-content').classList.add('hidden');
    document.getElementById('audio-player').classList.add('hidden');
    document.getElementById('feedback-panel').classList.add('hidden');
    document.getElementById('export-panel').classList.add('hidden');
    document.getElementById('chat-panel').classList.add('hidden');
    document.getElementById('ocr-text').classList.add('hidden');
    document.getElementById('ocr-empty').classList.remove('hidden');
}

// Load demo pages
function loadDemoPages() {
    state.pages = [...demoPages];
    renderThumbnails();
    selectPage(0);
    showMainContent();
    showToast('Demo pages loaded! Click "Explain This Page" to start', 'success');
}

// Age level management
function setAgeLevel(level) {
    state.ageLevel = level;
    
    // Update button states
    document.querySelectorAll('.age-level-btn').forEach(btn => {
        btn.classList.remove('border-blue-500', 'bg-blue-50');
        btn.classList.add('border-gray-200');
    });
    
    const activeBtn = document.getElementById(`age-btn-${level.replace('age', '')}`);
    if (activeBtn) {
        activeBtn.classList.remove('border-gray-200');
        activeBtn.classList.add('border-blue-500', 'bg-blue-50');
    }
    
    showToast(`Explanation level set to ${level.replace('age', 'Age ')}`, 'info');
}

// Enhanced explanation generation with real OCR
async function generateExplanation() {
    const page = state.pages[state.currentPageIndex];
    if (!page) {
        showToast('Please select a page first', 'warning');
        return;
    }

    // Show loading state
    document.getElementById('explanation-empty').innerHTML = `
        <div class="text-center py-12">
            <div class="spinner mx-auto mb-4"></div>
            <p class="text-gray-600 font-medium">Analyzing page...</p>
            <p class="text-sm text-gray-500 mt-2">Extracting text and generating explanation</p>
        </div>
    `;

    try {
        // Run OCR if not already done
        if (!page.ocrText) {
            await runOCR(page);
        } else {
            // Use existing OCR text
            state.ocrText = page.ocrText;
            displayOCRText();
        }

        // Generate explanation
        await new Promise(resolve => setTimeout(resolve, 1000));
        const explanation = generateExplanationText(page);
        state.explanation = explanation;

        // Display explanation
        document.getElementById('explanation-text').innerHTML = explanation.replace(/\n/g, '<br>');
        document.getElementById('explanation-empty').classList.add('hidden');
        document.getElementById('explanation-content').classList.remove('hidden');
        
        // Show controls
        document.getElementById('audio-player').classList.remove('hidden');
        document.getElementById('feedback-panel').classList.remove('hidden');
        document.getElementById('export-panel').classList.remove('hidden');
        document.getElementById('chat-panel').classList.remove('hidden');

        showToast('Explanation generated successfully!', 'success');
    } catch (error) {
        console.error('Error generating explanation:', error);
        showToast('Error generating explanation. Please try again.', 'error');
        document.getElementById('explanation-empty').innerHTML = `
            <div class="text-center py-8">
                <div class="text-5xl mb-4">❌</div>
                <p class="text-gray-600 mb-6">Failed to generate explanation</p>
                <button onclick="generateExplanation()" 
                        class="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
                    Try Again
                </button>
            </div>
        `;
    }
}

// Run OCR on page
async function runOCR(page) {
    document.getElementById('ocr-loading').classList.remove('hidden');
    document.getElementById('ocr-empty').classList.add('hidden');

    try {
        if (typeof Tesseract !== 'undefined') {
            // Use real Tesseract.js OCR
            const result = await Tesseract.recognize(
                page.url,
                'eng',
                {
                    logger: m => {
                        if (m.status === 'recognizing text') {
                            const progress = Math.round(m.progress * 100);
                            document.getElementById('ocr-progress').textContent = `${progress}%`;
                        }
                    }
                }
            );
            page.ocrText = result.data.text;
            state.ocrText = result.data.text;
        } else {
            // Fallback to demo text
            await new Promise(resolve => setTimeout(resolve, 1500));
            page.ocrText = page.ocrText || `Extracted text from ${page.title}`;
            state.ocrText = page.ocrText;
        }

        displayOCRText();
    } catch (error) {
        console.error('OCR error:', error);
        page.ocrText = `Sample text from ${page.title}`;
        state.ocrText = page.ocrText;
        displayOCRText();
    }

    document.getElementById('ocr-loading').classList.add('hidden');
}

function displayOCRText() {
    document.getElementById('ocr-text').textContent = state.ocrText;
    document.getElementById('ocr-text').classList.remove('hidden');
    document.getElementById('ocr-empty').classList.add('hidden');
}

function generateExplanationText(page) {
    const topic = page.title.toLowerCase();
    let explanation = '';

    if (topic.includes('photo')) {
        explanation = mockExplanations[state.ageLevel].photosynthesis;
    } else if (topic.includes('pyth')) {
        explanation = mockExplanations[state.ageLevel].pythagorean;
    } else if (topic.includes('water')) {
        explanation = mockExplanations[state.ageLevel].water;
    } else {
        // Generic explanation based on OCR text
        const ageDescriptions = {
            age8: `Let me explain this in a simple way!\n\n${state.ocrText}\n\nThis is about ${page.title}. It's really interesting and helps us understand how things work!`,
            age12: `Here's what this page is about:\n\n${state.ocrText}\n\nThis concept is important because it helps us understand ${page.title} better. Let me know if you have questions!`,
            age16: `Analysis of ${page.title}:\n\n${state.ocrText}\n\nThis material covers key concepts that are fundamental to understanding the subject. Consider how these ideas connect to broader themes.`,
            adult: `Professional Overview - ${page.title}:\n\n${state.ocrText}\n\nThis content requires careful analysis and synthesis with related concepts. Consider pedagogical approaches for teaching this material.`
        };
        explanation = ageDescriptions[state.ageLevel];
    }

    return explanation;
}

// Audio playback
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

function playAudio() {
    if (!state.explanation) return;

    const btn = document.getElementById('play-btn');

    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        btn.textContent = '▶';
        btn.classList.remove('animate-pulse');
        return;
    }

    currentUtterance = new SpeechSynthesisUtterance(state.explanation);
    currentUtterance.rate = state.settings.speed;

    currentUtterance.onstart = () => {
        btn.textContent = '⏸';
        btn.classList.add('animate-pulse');
    };

    currentUtterance.onend = () => {
        btn.textContent = '▶';
        btn.classList.remove('animate-pulse');
    };

    currentUtterance.onerror = (event) => {
        console.error('Speech error:', event);
        btn.textContent = '▶';
        btn.classList.remove('animate-pulse');
        showToast('Audio playback error. Please try again.', 'error');
    };

    speechSynthesis.speak(currentUtterance);
}

function updateSpeed(value) {
    state.settings.speed = parseFloat(value);
    document.getElementById('speed-value').textContent = value;
}

// Feedback system
function giveFeedback(type) {
    const ageLevels = ['age8', 'age12', 'age16', 'adult'];
    const currentIndex = ageLevels.indexOf(state.ageLevel);

    if (type === 'too-advanced' && currentIndex > 0) {
        setAgeLevel(ageLevels[currentIndex - 1]);
        showToast('Adjusted to simpler explanations. Click "Explain" again to see the difference!', 'success');
    } else if (type === 'too-simple' && currentIndex < ageLevels.length - 1) {
        setAgeLevel(ageLevels[currentIndex + 1]);
        showToast('Adjusted to more advanced explanations. Click "Explain" again!', 'success');
    } else {
        showToast('Thank you for your feedback! 🙏', 'success');
    }

    // Save feedback to localStorage
    const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
    feedback.push({
        type,
        page: state.pages[state.currentPageIndex]?.title,
        ageLevel: state.ageLevel,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('feedback', JSON.stringify(feedback.slice(-20))); // Keep last 20
}

// Chat functionality - FIXED VERSION
function sendMessage() {
    const input = document.getElementById('chat-input');
    const question = input.value.trim();
    if (!question) {
        showToast('Please type a question first', 'warning');
        return;
    }

    const messagesDiv = document.getElementById('chat-messages');
    if (!messagesDiv) return;

    // Clear empty state if present
    const emptyState = messagesDiv.querySelector('.text-center');
    if (emptyState) {
        messagesDiv.innerHTML = '';
    }

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.style.opacity = '0';
    userMsg.innerHTML = `
        <div class="text-xs font-semibold mb-1 opacity-90">👤 You</div>
        <div class="text-sm">${escapeHtml(question)}</div>
    `;
    messagesDiv.appendChild(userMsg);
    
    // Fade in animation
    setTimeout(() => { userMsg.style.opacity = '1'; userMsg.style.transition = 'opacity 0.3s'; }, 10);

    input.value = '';
    input.focus();
    
    // Smooth scroll
    messagesDiv.scrollTo({
        top: messagesDiv.scrollHeight,
        behavior: 'smooth'
    });

    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message assistant';
    typingIndicator.id = 'typing-indicator';
    typingIndicator.innerHTML = `
        <div class="text-xs font-semibold mb-1 text-gray-600">🤖 Assistant</div>
        <div class="text-sm text-gray-500 flex items-center gap-2">
            <span class="animate-pulse">Thinking</span>
            <span class="animate-bounce">.</span>
            <span class="animate-bounce" style="animation-delay: 0.1s">.</span>
            <span class="animate-bounce" style="animation-delay: 0.2s">.</span>
        </div>
    `;
    messagesDiv.appendChild(typingIndicator);
    messagesDiv.scrollTo({ top: messagesDiv.scrollHeight, behavior: 'smooth' });

    // Generate response
    setTimeout(() => {
        typingIndicator.remove();
        
        const answer = generateAnswer(question);
        const assistantMsg = document.createElement('div');
        assistantMsg.className = 'chat-message assistant';
        assistantMsg.style.opacity = '0';
        assistantMsg.innerHTML = `
            <div class="text-xs font-semibold mb-1 text-gray-600">🤖 Assistant</div>
            <div class="text-sm text-gray-700">${answer}</div>
        `;
        messagesDiv.appendChild(assistantMsg);
        
        // Fade in
        setTimeout(() => { assistantMsg.style.opacity = '1'; assistantMsg.style.transition = 'opacity 0.3s'; }, 10);
        
        messagesDiv.scrollTo({
            top: messagesDiv.scrollHeight,
            behavior: 'smooth'
        });
    }, 800);
}

function generateAnswer(question) {
    const q = question.toLowerCase();

    if (q.includes('what') && (q.includes('diagram') || q.includes('show') || q.includes('picture'))) {
        return 'This diagram illustrates the main concept from the page. It uses visual elements like shapes, arrows, and labels to help you understand the topic better than words alone. Each part of the diagram represents an important element of the process or concept.';
    }

    if (q.includes('how') && q.includes('work')) {
        return 'It works by following the steps or process shown in the diagram. Each component connects to the next, creating a complete system or cycle. The arrows typically show the direction of flow or the sequence of events.';
    }

    if (q.includes('why')) {
        return 'This is important because it helps us understand a fundamental concept that applies to many real-world situations. Learning this will give you a foundation for understanding more advanced topics later.';
    }

    if (q.includes('define') || q.includes('what is') || q.includes('what does') || q.includes('mean')) {
        return 'Based on the context of this page, this term refers to a key concept that\'s essential for understanding the overall topic. The explanation above provides more details about how it works and why it matters.';
    }

    if (q.includes('example')) {
        return 'Great question! Real-world examples help make abstract concepts concrete. Think about situations in your daily life where you might encounter this concept. The principles shown here apply to many practical scenarios.';
    }

    if (q.includes('step')) {
        return 'To understand this step-by-step:\n1. Start with the first element or concept\n2. Follow the sequence or arrows\n3. Notice how each part connects to the next\n4. See how it all comes together in the final result';
    }

    // Default response
    return `That's a great question about ${state.pages[state.currentPageIndex]?.title || 'this topic'}! The explanation above covers the main concepts. If you need more specific information about a particular part, feel free to ask about that specific element.`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export functionality
function downloadTranscript() {
    if (!state.explanation) {
        showToast('No explanation to download', 'warning');
        return;
    }

    const content = `Textbook Assistant - Explanation\n\nPage: ${state.pages[state.currentPageIndex]?.title}\nAge Level: ${state.ageLevel}\nDate: ${new Date().toLocaleString()}\n\n${'='.repeat(50)}\n\n${state.explanation}\n\n${'='.repeat(50)}\n\nExtracted Text:\n${state.ocrText}`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `explanation-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Transcript downloaded successfully! 📄', 'success');
}

// Zoom controls
function zoomIn() {
    state.zoom = Math.min(state.zoom + 0.25, 3);
    updateZoom();
}

function zoomOut() {
    state.zoom = Math.max(state.zoom - 0.25, 0.5);
    updateZoom();
}

function updateZoom() {
    const img = document.getElementById('page-image');
    img.style.transform = `scale(${state.zoom})`;
    img.style.transformOrigin = 'top left';
    document.getElementById('zoom-level').textContent = `${Math.round(state.zoom * 100)}%`;
}

// OCR panel toggle
function toggleOCR() {
    const content = document.getElementById('ocr-content');
    const toggle = document.getElementById('ocr-toggle');
    const isHidden = content.style.display === 'none';

    content.style.display = isHidden ? 'block' : 'none';
    toggle.textContent = isHidden ? '▼' : '▶';
}

// Modal controls
function showSettings() {
    document.getElementById('settings-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeSettings() {
    document.getElementById('settings-modal').classList.add('hidden');
    document.body.style.overflow = '';
    saveSettings();
}

// Settings management
function toggleHighContrast() {
    state.settings.highContrast = document.getElementById('high-contrast').checked;
    document.body.classList.toggle('high-contrast', state.settings.highContrast);
    saveSettings();
}

function toggleLargeText() {
    state.settings.largeText = document.getElementById('large-text').checked;
    document.body.classList.toggle('large-text', state.settings.largeText);
    saveSettings();
}

function loadSettings() {
    const saved = localStorage.getItem('settings');
    if (saved) {
        state.settings = { ...state.settings, ...JSON.parse(saved) };
        document.getElementById('high-contrast').checked = state.settings.highContrast;
        document.getElementById('large-text').checked = state.settings.largeText;
        if (state.settings.highContrast) document.body.classList.add('high-contrast');
        if (state.settings.largeText) document.body.classList.add('large-text');
    }
}

function saveSettings() {
    localStorage.setItem('settings', JSON.stringify(state.settings));
}

// Toast notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="text-2xl">${icons[type]}</span>
            <span class="flex-1 font-medium">${message}</span>
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Quick tips with ?
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        showQuickTips();
    }

    // Play/pause audio
    if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        if (state.explanation) {
            playAudio();
        }
    }

    // Close modals with Escape
    if (e.key === 'Escape') {
        closeQuickTips();
        closeSettings();
    }
});

// Prevent default drag behavior on document
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    document.body.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
    }, false);
});

console.log('🚀 Textbook Assistant loaded successfully!');
console.log('📚 Upload files or click "Try Demo Pages" to get started');


// Region selection functionality
let regionSelectMode = false;
let regionStart = null;
let currentRegion = null;

function toggleRegionSelect() {
    regionSelectMode = !regionSelectMode;
    const btn = document.getElementById('region-select-btn');
    if (regionSelectMode) {
        btn.classList.add('bg-purple-600', 'text-white');
        btn.classList.remove('bg-purple-100', 'text-purple-700');
        btn.textContent = '✓ Region Mode Active';
        showToast('Click and drag on the image to select a region', 'info');
    } else {
        btn.classList.remove('bg-purple-600', 'text-white');
        btn.classList.add('bg-purple-100', 'text-purple-700');
        btn.textContent = '🎯 Select Region';
    }
}

function startRegionSelect(e) {
    if (!regionSelectMode || !state.pages[state.currentPageIndex]) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    regionStart = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

function updateRegionSelect(e) {
    if (!regionSelectMode || !regionStart) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    
    currentRegion = {
        x: Math.min(regionStart.x, currentX),
        y: Math.min(regionStart.y, currentY),
        width: Math.abs(currentX - regionStart.x),
        height: Math.abs(currentY - regionStart.y)
    };
    
    drawRegion();
}

function endRegionSelect(e) {
    if (!regionSelectMode || !regionStart) return;
    
    if (currentRegion && currentRegion.width > 10 && currentRegion.height > 10) {
        state.selectedRegion = currentRegion;
        document.getElementById('region-info').classList.remove('hidden');
        document.getElementById('region-coords').textContent = 
            `(${Math.round(currentRegion.x)}, ${Math.round(currentRegion.y)}) - ${Math.round(currentRegion.width)}×${Math.round(currentRegion.height)}px`;
        showToast('Region selected! Click "Explain" to analyze this area', 'success');
    }
    
    regionStart = null;
}

function drawRegion() {
    const canvas = document.getElementById('region-canvas');
    const img = document.getElementById('page-image');
    
    if (!canvas || !img || img.style.display === 'none') return;
    
    canvas.width = img.offsetWidth;
    canvas.height = img.offsetHeight;
    canvas.style.display = 'block';
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (currentRegion) {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.8)';
        ctx.lineWidth = 3;
        ctx.fillRect(currentRegion.x, currentRegion.y, currentRegion.width, currentRegion.height);
        ctx.strokeRect(currentRegion.x, currentRegion.y, currentRegion.width, currentRegion.height);
    }
}

// Simplify/Expand functionality
let isSimplified = false;
let fullExplanationText = '';

function simplifyExplanation() {
    if (isSimplified) return;
    
    fullExplanationText = state.explanation;
    const lines = state.explanation.split('\n').filter(l => l.trim());
    const simplified = lines.slice(0, 3).join('\n\n') + '\n\n(Simplified view - click "Expand" for full details)';
    
    document.getElementById('explanation-text').innerHTML = simplified.replace(/\n/g, '<br>');
    isSimplified = true;
    
    document.getElementById('simplify-btn').classList.add('opacity-50', 'cursor-not-allowed');
    document.getElementById('expand-btn').classList.remove('opacity-50', 'cursor-not-allowed');
    
    showToast('Explanation simplified', 'info');
}

function expandExplanation() {
    if (!isSimplified) return;
    
    document.getElementById('explanation-text').innerHTML = fullExplanationText.replace(/\n/g, '<br>');
    isSimplified = false;
    
    document.getElementById('expand-btn').classList.add('opacity-50', 'cursor-not-allowed');
    document.getElementById('simplify-btn').classList.remove('opacity-50', 'cursor-not-allowed');
    
    showToast('Explanation expanded', 'info');
}

// Export highlights
function downloadHighlights() {
    if (!state.selectedRegion) {
        showToast('No region selected to export', 'warning');
        return;
    }
    
    const data = {
        page: state.pages[state.currentPageIndex]?.title,
        region: state.selectedRegion,
        explanation: state.explanation,
        ageLevel: state.ageLevel,
        timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `highlights-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Highlights exported! 🎯', 'success');
}

function showAudioExportInfo() {
    showToast('Audio export requires server-side processing. Download transcript instead or use the in-app player.', 'info');
}

// Session history management
function updateSessionHistory() {
    const history = JSON.parse(localStorage.getItem('sessionHistory') || '[]');
    const historyDiv = document.getElementById('session-history');
    
    if (history.length === 0) {
        historyDiv.innerHTML = '<p class="text-sm text-gray-500 text-center py-4">No history yet</p>';
        return;
    }
    
    historyDiv.innerHTML = history.slice(0, 5).map(session => `
        <div class="p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
            <div class="text-sm font-medium text-gray-900">${session.page}</div>
            <div class="text-xs text-gray-500 mt-1">
                ${session.ageLevel.replace('age', 'Age ')} • ${new Date(session.timestamp).toLocaleDateString()}
            </div>
        </div>
    `).join('');
}

function addToSessionHistory(page, ageLevel) {
    const history = JSON.parse(localStorage.getItem('sessionHistory') || '[]');
    history.unshift({
        page,
        ageLevel,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('sessionHistory', JSON.stringify(history.slice(0, 10)));
    updateSessionHistory();
}

// Enhanced explanation generation with history
const originalGenerateExplanation = generateExplanation;
generateExplanation = async function() {
    await originalGenerateExplanation();
    
    // Add to history
    if (state.pages[state.currentPageIndex]) {
        addToSessionHistory(state.pages[state.currentPageIndex].title, state.ageLevel);
    }
    
    // Show controls
    document.getElementById('explanation-controls').classList.remove('hidden');
    document.getElementById('highlight-sync-indicator').classList.remove('hidden');
};

// Initialize session history on load
document.addEventListener('DOMContentLoaded', () => {
    updateSessionHistory();
});

console.log('✨ All 20 features loaded and ready!');
console.log('📚 Features: Upload, OCR, Explanations, TTS, Q&A, Region Select, Simplify/Expand, Export, History, and more!');


// ============================================================================
// VOICE CONTROLS - Web Speech Recognition API
// ============================================================================

let recognition = null;
let isListening = false;

function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            isListening = true;
            showToast('🎤 Listening... Speak your question', 'info');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('chat-input').value = transcript;
            showToast(`Heard: "${transcript}"`, 'success');
            isListening = false;
        };

        recognition.onerror = (event) => {
            isListening = false;
            let errorMsg = 'Voice input error';
            switch(event.error) {
                case 'no-speech':
                    errorMsg = 'No speech detected. Please try again.';
                    break;
                case 'audio-capture':
                    errorMsg = 'No microphone found. Please check your device.';
                    break;
                case 'not-allowed':
                    errorMsg = 'Microphone permission denied. Please allow microphone access.';
                    break;
                default:
                    errorMsg = `Voice input error: ${event.error}`;
            }
            showToast(errorMsg, 'error');
        };

        recognition.onend = () => {
            isListening = false;
        };

        return true;
    }
    return false;
}

function startVoiceInput() {
    if (!recognition) {
        const initialized = initVoiceRecognition();
        if (!initialized) {
            showToast('Voice input not supported in this browser. Try Chrome or Edge.', 'warning');
            return;
        }
    }

    if (isListening) {
        recognition.stop();
        return;
    }

    try {
        recognition.start();
    } catch (error) {
        showToast('Could not start voice input. Please try again.', 'error');
    }
}

// Add voice input button to chat
function addVoiceInputButton() {
    const chatInput = document.getElementById('chat-input');
    if (chatInput && !document.getElementById('voice-input-btn')) {
        const voiceBtn = document.createElement('button');
        voiceBtn.id = 'voice-input-btn';
        voiceBtn.onclick = startVoiceInput;
        voiceBtn.className = 'p-3 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors';
        voiceBtn.setAttribute('aria-label', 'Use voice input');
        voiceBtn.innerHTML = '🎤';
        voiceBtn.title = 'Click to use voice input';
        
        const chatForm = chatInput.parentElement;
        chatForm.insertBefore(voiceBtn, chatForm.querySelector('button[onclick="sendMessage()"]'));
    }
}

// ============================================================================
// ENHANCED ERROR HANDLING & PROGRESS NOTIFICATIONS
// ============================================================================

// Progress bar component
function showProgressBar(message, progress = 0) {
    const existingProgress = document.getElementById('global-progress-bar');
    if (existingProgress) {
        existingProgress.remove();
    }

    const progressBar = document.createElement('div');
    progressBar.id = 'global-progress-bar';
    progressBar.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-xl shadow-2xl p-4 min-w-[300px] max-w-md';
    progressBar.innerHTML = `
        <div class="flex items-center gap-3 mb-3">
            <div class="animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
            <div class="flex-1">
                <div class="font-semibold text-gray-900">${message}</div>
                <div class="text-sm text-gray-600" id="progress-percentage">${progress}%</div>
            </div>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
            <div id="progress-bar-fill" class="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300" style="width: ${progress}%"></div>
        </div>
        <div class="mt-2 text-xs text-gray-500" id="progress-detail"></div>
    `;
    document.body.appendChild(progressBar);
    return progressBar;
}

function updateProgressBar(progress, detail = '') {
    const progressBar = document.getElementById('global-progress-bar');
    if (progressBar) {
        const fill = document.getElementById('progress-bar-fill');
        const percentage = document.getElementById('progress-percentage');
        const detailEl = document.getElementById('progress-detail');
        
        if (fill) fill.style.width = `${progress}%`;
        if (percentage) percentage.textContent = `${Math.round(progress)}%`;
        if (detailEl && detail) detailEl.textContent = detail;
    }
}

function hideProgressBar() {
    const progressBar = document.getElementById('global-progress-bar');
    if (progressBar) {
        progressBar.style.opacity = '0';
        progressBar.style.transform = 'translate(-50%, -20px)';
        setTimeout(() => progressBar.remove(), 300);
    }
}

// Enhanced error handler
function handleError(error, context = 'Operation') {
    console.error(`${context} error:`, error);
    
    let userMessage = '';
    let suggestedAction = '';

    if (error.name === 'NotAllowedError') {
        userMessage = 'Permission denied';
        suggestedAction = 'Please allow the required permissions in your browser settings.';
    } else if (error.name === 'NotFoundError') {
        userMessage = 'Resource not found';
        suggestedAction = 'Please check if the file exists and try again.';
    } else if (error.name === 'NetworkError') {
        userMessage = 'Network error';
        suggestedAction = 'Please check your internet connection and try again.';
    } else if (error.message) {
        userMessage = error.message;
        suggestedAction = 'Please try again or contact support if the problem persists.';
    } else {
        userMessage = 'An unexpected error occurred';
        suggestedAction = 'Please refresh the page and try again.';
    }

    showErrorNotification(userMessage, suggestedAction, context);
}

function showErrorNotification(message, suggestion, context) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'fixed top-20 right-6 z-50 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-2xl p-4 max-w-md animate-slide-in-right';
    errorDiv.innerHTML = `
        <div class="flex items-start gap-3">
            <span class="text-2xl">❌</span>
            <div class="flex-1">
                <div class="font-semibold text-red-900">${context} Failed</div>
                <div class="text-sm text-red-800 mt-1">${message}</div>
                <div class="text-xs text-red-700 mt-2 p-2 bg-red-100 rounded">
                    💡 ${suggestion}
                </div>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" 
                    class="text-red-400 hover:text-red-600 text-xl">×</button>
        </div>
    `;
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.style.opacity = '0';
        setTimeout(() => errorDiv.remove(), 300);
    }, 8000);
}

// ============================================================================
// ENHANCED OCR WITH PROGRESS CALLBACKS
// ============================================================================

async function runOCRWithProgress(page) {
    showProgressBar('Extracting text from image...', 0);
    
    try {
        if (typeof Tesseract !== 'undefined') {
            const result = await Tesseract.recognize(
                page.url,
                'eng',
                {
                    logger: m => {
                        if (m.status === 'recognizing text') {
                            const progress = Math.round(m.progress * 100);
                            updateProgressBar(progress, `Processing: ${m.status}`);
                        } else if (m.status) {
                            updateProgressBar(m.progress * 100 || 0, m.status);
                        }
                    }
                }
            );
            
            hideProgressBar();
            page.ocrText = result.data.text;
            state.ocrText = result.data.text;
            showToast('✅ Text extracted successfully!', 'success');
            return result.data.text;
        } else {
            // Fallback simulation
            for (let i = 0; i <= 100; i += 10) {
                await new Promise(resolve => setTimeout(resolve, 150));
                updateProgressBar(i, i < 50 ? 'Analyzing image...' : 'Extracting text...');
            }
            hideProgressBar();
            page.ocrText = page.ocrText || `Extracted text from ${page.title}`;
            state.ocrText = page.ocrText;
            showToast('✅ Text extracted (demo mode)', 'success');
            return page.ocrText;
        }
    } catch (error) {
        hideProgressBar();
        handleError(error, 'OCR Text Extraction');
        // Return fallback text
        page.ocrText = `Sample text from ${page.title}`;
        state.ocrText = page.ocrText;
        return page.ocrText;
    }
}

// Replace the old runOCR function
const oldRunOCR = runOCR;
runOCR = runOCRWithProgress;

// ============================================================================
// FILE VALIDATION & ERROR HANDLING
// ============================================================================

function validateFile(file) {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
    
    if (!allowedTypes.includes(file.type)) {
        showErrorNotification(
            `File type "${file.type}" is not supported`,
            'Please upload JPG, PNG, GIF, WEBP, or PDF files only.',
            'File Upload'
        );
        return false;
    }
    
    if (file.size > maxSize) {
        showErrorNotification(
            `File "${file.name}" is too large (${(file.size / 1024 / 1024).toFixed(2)}MB)`,
            'Please upload files smaller than 10MB for best performance.',
            'File Upload'
        );
        return false;
    }
    
    return true;
}

// Enhanced file handling with validation
const originalHandleFiles = handleFiles;
handleFiles = async function(files) {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(validateFile);
    
    if (validFiles.length === 0) {
        showToast('No valid files to upload', 'warning');
        return;
    }
    
    if (validFiles.length < fileArray.length) {
        showToast(`${fileArray.length - validFiles.length} file(s) skipped due to validation errors`, 'warning');
    }
    
    showProgressBar('Uploading files...', 0);
    
    for (let i = 0; i < validFiles.length; i++) {
        const progress = ((i + 1) / validFiles.length) * 100;
        updateProgressBar(progress, `Processing ${validFiles[i].name}...`);
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    hideProgressBar();
    await originalHandleFiles(validFiles);
};

// ============================================================================
// KEYBOARD SHORTCUTS ENHANCEMENT
// ============================================================================

// Enhanced keyboard shortcuts with visual feedback
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K: Focus search/chat
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.focus();
            showToast('💬 Chat focused - Type your question', 'info');
        }
    }
    
    // Ctrl/Cmd + E: Trigger explanation
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        if (state.pages.length > 0) {
            generateExplanation();
        } else {
            showToast('⚠️ Please upload or load demo pages first', 'warning');
        }
    }
    
    // Ctrl/Cmd + S: Save/Export
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (state.explanation) {
            downloadTranscript();
        } else {
            showToast('⚠️ No explanation to save yet', 'warning');
        }
    }
});

// Show keyboard shortcuts hint
function showKeyboardShortcutsHint() {
    const hint = document.createElement('div');
    hint.className = 'fixed bottom-6 left-6 bg-gray-900 text-white p-4 rounded-xl shadow-2xl max-w-sm z-40';
    hint.innerHTML = `
        <div class="font-semibold mb-2">⌨️ Keyboard Shortcuts</div>
        <div class="text-sm space-y-1 text-gray-300">
            <div><kbd class="px-2 py-1 bg-gray-700 rounded text-xs">?</kbd> Show help</div>
            <div><kbd class="px-2 py-1 bg-gray-700 rounded text-xs">Space</kbd> Play/Pause audio</div>
            <div><kbd class="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+K</kbd> Focus chat</div>
            <div><kbd class="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+E</kbd> Explain page</div>
            <div><kbd class="px-2 py-1 bg-gray-700 rounded text-xs">Ctrl+S</kbd> Save transcript</div>
        </div>
        <button onclick="this.parentElement.remove()" class="mt-2 text-xs text-gray-400 hover:text-white">Dismiss</button>
    `;
    document.body.appendChild(hint);
    
    setTimeout(() => {
        hint.style.opacity = '0';
        setTimeout(() => hint.remove(), 300);
    }, 10000);
}

// Show hint on first visit
setTimeout(() => {
    if (!localStorage.getItem('keyboardHintShown')) {
        showKeyboardShortcutsHint();
        localStorage.setItem('keyboardHintShown', 'true');
    }
}, 3000);

// ============================================================================
// TESTING & DIAGNOSTICS
// ============================================================================

function runDiagnostics() {
    console.log('🔍 Running System Diagnostics...');
    
    const diagnostics = {
        browser: navigator.userAgent,
        speechSynthesis: 'speechSynthesis' in window,
        speechRecognition: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,
        fileAPI: 'FileReader' in window,
        localStorage: typeof(Storage) !== 'undefined',
        tesseract: typeof Tesseract !== 'undefined',
        webGL: !!document.createElement('canvas').getContext('webgl'),
        online: navigator.onLine,
        cookiesEnabled: navigator.cookieEnabled,
        language: navigator.language,
        platform: navigator.platform,
        screenResolution: `${screen.width}x${screen.height}`,
        viewportSize: `${window.innerWidth}x${window.innerHeight}`,
        colorDepth: screen.colorDepth,
        pixelRatio: window.devicePixelRatio
    };
    
    console.table(diagnostics);
    
    // Show user-friendly summary
    const issues = [];
    if (!diagnostics.speechSynthesis) issues.push('Text-to-speech not available');
    if (!diagnostics.speechRecognition) issues.push('Voice input not available');
    if (!diagnostics.localStorage) issues.push('Settings cannot be saved');
    
    if (issues.length > 0) {
        showToast(`⚠️ ${issues.length} feature(s) limited: ${issues.join(', ')}`, 'warning');
    } else {
        showToast('✅ All features available!', 'success');
    }
    
    return diagnostics;
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Textbook Assistant Initializing...');
    
    // Add voice input button
    setTimeout(addVoiceInputButton, 1000);
    
    // Run diagnostics in background
    setTimeout(runDiagnostics, 2000);
    
    console.log('✅ All systems ready!');
    console.log('💡 Press ? for help, Ctrl+K for chat, Ctrl+E to explain');
});

// Export for testing
window.textbookAssistant = {
    state,
    runDiagnostics,
    showProgressBar,
    handleError,
    startVoiceInput
};

console.log('🎉 Enhanced features loaded: Voice controls, Error handling, Progress tracking, Keyboard shortcuts');

// ============================================================================
// QUICK TIPS TOAST - Simple and Working
// ============================================================================

function showQuickTips() {
    const toast = document.getElementById('quick-tips-toast');
    if (toast) {
        toast.classList.remove('hidden');
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.style.transition = 'all 0.3s ease-out';
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(0)';
        }, 10);
        
        // Auto-hide after 10 seconds
        setTimeout(() => {
            closeQuickTips();
        }, 10000);
    }
}

function closeQuickTips() {
    const toast = document.getElementById('quick-tips-toast');
    if (toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }
}

// Show quick tips on first visit
function checkFirstVisit() {
    if (!localStorage.getItem('hasVisited')) {
        setTimeout(() => showQuickTips(), 1500);
        localStorage.setItem('hasVisited', 'true');
    }
}


// ============================================================================
// DESIGN ENHANCEMENTS - Startup-Level Polish
// ============================================================================

// Show floating upload button after first upload
function showFloatingUploadButton() {
    const floatingBtn = document.getElementById('floating-upload-btn');
    if (floatingBtn && state.pages.length > 0) {
        floatingBtn.classList.remove('hidden');
        floatingBtn.classList.add('animate-bounce-in');
    }
}

// Enhanced page selection with better visuals
const originalSelectPage = selectPage;
selectPage = function(index) {
    originalSelectPage(index);
    showFloatingUploadButton();
};

// Enhanced load demo pages
const originalLoadDemoPages = loadDemoPages;
loadDemoPages = function() {
    originalLoadDemoPages();
    showFloatingUploadButton();
};

// Add bounce-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce-in {
        0% { transform: scale(0); opacity: 0; }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); opacity: 1; }
    }
    .animate-bounce-in {
        animation: bounce-in 0.5s ease-out;
    }
`;
document.head.appendChild(style);

// Improved help modal with step navigation
let currentHelpStep = 0;
const helpSteps = [
    {
        title: "Welcome! 👋",
        content: `
            <div class="text-center py-8">
                <div class="text-6xl mb-4">📚</div>
                <h3 class="text-2xl font-bold mb-4">Transform Your Learning Experience</h3>
                <p class="text-lg text-gray-600 mb-6">This AI-powered assistant helps you understand textbook content through:</p>
                <div class="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                    <div class="p-4 bg-primary-50 rounded-xl">
                        <div class="text-3xl mb-2">📸</div>
                        <div class="font-semibold">Upload Pages</div>
                    </div>
                    <div class="p-4 bg-purple-50 rounded-xl">
                        <div class="text-3xl mb-2">🎯</div>
                        <div class="font-semibold">Age-Appropriate</div>
                    </div>
                    <div class="p-4 bg-pink-50 rounded-xl">
                        <div class="text-3xl mb-2">🔊</div>
                        <div class="font-semibold">Audio Support</div>
                    </div>
                    <div class="p-4 bg-green-50 rounded-xl">
                        <div class="text-3xl mb-2">💬</div>
                        <div class="font-semibold">Interactive Q&A</div>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "Step 1: Upload Pages 📸",
        content: `
            <div class="py-6">
                <div class="text-5xl text-center mb-6">📄</div>
                <h3 class="text-xl font-bold mb-4">Upload Your Textbook Pages</h3>
                <ul class="space-y-3 text-gray-700">
                    <li class="flex items-start gap-3">
                        <span class="text-2xl">✓</span>
                        <span><strong>Drag & Drop:</strong> Simply drag image or PDF files onto the upload area</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="text-2xl">✓</span>
                        <span><strong>Click to Browse:</strong> Or click anywhere on the upload zone to select files</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="text-2xl">✓</span>
                        <span><strong>Supported Formats:</strong> JPG, PNG, GIF, WEBP, and PDF files</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="text-2xl">✓</span>
                        <span><strong>Try Demo:</strong> Click "Try Demo Pages" to see examples instantly</span>
                    </li>
                </ul>
            </div>
        `
    },
    {
        title: "Step 2: Select Age Level 🎯",
        content: `
            <div class="py-6">
                <div class="text-5xl text-center mb-6">🎯</div>
                <h3 class="text-xl font-bold mb-4">Choose Your Explanation Level</h3>
                <div class="space-y-4">
                    <div class="p-4 bg-blue-50 rounded-xl">
                        <div class="font-bold text-lg mb-2">Age 8 - Simple & Fun</div>
                        <p class="text-sm text-gray-600">Uses simple words, analogies, and emojis. Perfect for elementary students.</p>
                    </div>
                    <div class="p-4 bg-purple-50 rounded-xl">
                        <div class="font-bold text-lg mb-2">Age 12 - Clear & Detailed</div>
                        <p class="text-sm text-gray-600">Balanced explanations with some technical terms. Great for middle school.</p>
                    </div>
                    <div class="p-4 bg-pink-50 rounded-xl">
                        <div class="font-bold text-lg mb-2">Age 16 - Academic</div>
                        <p class="text-sm text-gray-600">Academic language with detailed analysis. Suitable for high school.</p>
                    </div>
                    <div class="p-4 bg-green-50 rounded-xl">
                        <div class="font-bold text-lg mb-2">Adult - Professional</div>
                        <p class="text-sm text-gray-600">Comprehensive, professional explanations. Perfect for teachers and adults.</p>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "Step 3: Generate Explanation ✨",
        content: `
            <div class="py-6">
                <div class="text-5xl text-center mb-6">✨</div>
                <h3 class="text-xl font-bold mb-4">Get Your Explanation</h3>
                <ol class="space-y-4 text-gray-700">
                    <li class="flex items-start gap-3">
                        <span class="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
                        <span>Click the big <strong>"Explain This Page"</strong> button</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
                        <span>Watch the progress bar as text is extracted (OCR)</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
                        <span>Your age-appropriate explanation appears automatically</span>
                    </li>
                    <li class="flex items-start gap-3">
                        <span class="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
                        <span>Use <strong>Simplify/Expand</strong> buttons to adjust detail level</span>
                    </li>
                </ol>
                <div class="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
                    <div class="font-semibold text-yellow-900 mb-2">💡 Pro Tip:</div>
                    <p class="text-sm text-yellow-800">You can select a specific region on the page to focus the explanation on diagrams or equations!</p>
                </div>
            </div>
        `
    },
    {
        title: "Step 4: Listen & Learn 🔊",
        content: `
            <div class="py-6">
                <div class="text-5xl text-center mb-6">🔊</div>
                <h3 class="text-xl font-bold mb-4">Audio Features</h3>
                <div class="space-y-4">
                    <div class="p-4 bg-purple-50 rounded-xl">
                        <div class="font-bold mb-2">🎵 Text-to-Speech</div>
                        <p class="text-sm text-gray-600">Click the Play button to hear the explanation read aloud with natural voice</p>
                    </div>
                    <div class="p-4 bg-blue-50 rounded-xl">
                        <div class="font-bold mb-2">⚡ Speed Control</div>
                        <p class="text-sm text-gray-600">Adjust playback speed from 0.5x (slower) to 2.0x (faster)</p>
                    </div>
                    <div class="p-4 bg-pink-50 rounded-xl">
                        <div class="font-bold mb-2">🎤 Voice Input</div>
                        <p class="text-sm text-gray-600">Click the microphone button in chat to ask questions with your voice</p>
                    </div>
                    <div class="p-4 bg-green-50 rounded-xl">
                        <div class="font-bold mb-2">⌨️ Keyboard Shortcut</div>
                        <p class="text-sm text-gray-600">Press <kbd class="px-2 py-1 bg-white border rounded">Space</kbd> to play/pause audio anytime</p>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "Keyboard Shortcuts ⌨️",
        content: `
            <div class="py-6">
                <div class="text-5xl text-center mb-6">⌨️</div>
                <h3 class="text-xl font-bold mb-4">Master the Shortcuts</h3>
                <div class="grid grid-cols-2 gap-4">
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-lg">Tab</kbd>
                        <p class="text-sm text-gray-600 mt-2">Navigate between elements</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-lg">Space</kbd>
                        <p class="text-sm text-gray-600 mt-2">Play/Pause audio</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-lg">?</kbd>
                        <p class="text-sm text-gray-600 mt-2">Show this help</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-lg">Esc</kbd>
                        <p class="text-sm text-gray-600 mt-2">Close modals</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-sm">Ctrl+K</kbd>
                        <p class="text-sm text-gray-600 mt-2">Focus chat input</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-sm">Ctrl+E</kbd>
                        <p class="text-sm text-gray-600 mt-2">Generate explanation</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-sm">Ctrl+S</kbd>
                        <p class="text-sm text-gray-600 mt-2">Save transcript</p>
                    </div>
                    <div class="p-4 bg-gray-50 rounded-xl">
                        <kbd class="px-3 py-2 bg-white border-2 rounded font-mono text-lg">+/-</kbd>
                        <p class="text-sm text-gray-600 mt-2">Zoom in/out</p>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "Ready to Start! 🚀",
        content: `
            <div class="py-6 text-center">
                <div class="text-6xl mb-6">🎉</div>
                <h3 class="text-2xl font-bold mb-4">You're All Set!</h3>
                <p class="text-lg text-gray-600 mb-8">Start by uploading a textbook page or trying our demo content</p>
                <div class="grid grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
                    <div class="p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl">
                        <div class="text-4xl mb-2">📸</div>
                        <div class="font-bold">Upload</div>
                        <div class="text-sm text-gray-600">Your own pages</div>
                    </div>
                    <div class="p-6 bg-gradient-to-br from-pink-50 to-rose-100 rounded-2xl">
                        <div class="text-4xl mb-2">⚡</div>
                        <div class="font-bold">Demo</div>
                        <div class="text-sm text-gray-600">Try examples</div>
                    </div>
                </div>
                <div class="p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                    <p class="text-sm text-blue-900"><strong>💡 Tip:</strong> Press <kbd class="px-2 py-1 bg-white border rounded">?</kbd> anytime to see this help again</p>
                </div>
            </div>
        `
    }
];

function renderHelpStep() {
    const step = helpSteps[currentHelpStep];
    const contentDiv = document.getElementById('help-step-content');
    if (contentDiv) {
        contentDiv.innerHTML = step.content;
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById('help-prev-btn');
    const nextBtn = document.getElementById('help-next-btn');
    
    if (prevBtn) {
        prevBtn.disabled = currentHelpStep === 0;
        prevBtn.classList.toggle('opacity-50', currentHelpStep === 0);
        prevBtn.classList.toggle('cursor-not-allowed', currentHelpStep === 0);
    }
    
    if (nextBtn) {
        if (currentHelpStep === helpSteps.length - 1) {
            nextBtn.textContent = '🎉 Start Using!';
            nextBtn.onclick = closeHelp;
        } else {
            nextBtn.textContent = 'Next →';
            nextBtn.onclick = nextHelpStep;
        }
    }
    
    // Update dots
    renderHelpDots();
}

function renderHelpDots() {
    const dotsContainer = document.getElementById('help-dots');
    if (!dotsContainer) return;
    
    dotsContainer.innerHTML = helpSteps.map((_, index) => `
        <button 
            onclick="goToHelpStep(${index})"
            class="w-3 h-3 rounded-full transition-all ${
                index === currentHelpStep 
                    ? 'bg-primary-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
            }"
            aria-label="Go to step ${index + 1}"
        ></button>
    `).join('');
}

function nextHelpStep() {
    if (currentHelpStep < helpSteps.length - 1) {
        currentHelpStep++;
        renderHelpStep();
    }
}

function previousHelpStep() {
    if (currentHelpStep > 0) {
        currentHelpStep--;
        renderHelpStep();
    }
}

function goToHelpStep(index) {
    currentHelpStep = index;
    renderHelpStep();
}

// Override showHelp to initialize step navigation
const originalShowHelp = showHelp;
showHelp = function() {
    currentHelpStep = 0;
    originalShowHelp();
    
    // Add step content container if not exists
    setTimeout(() => {
        const modal = document.getElementById('help-modal');
        if (modal && !document.getElementById('help-step-content')) {
            const contentArea = modal.querySelector('.space-y-4');
            if (contentArea) {
                contentArea.id = 'help-step-content';
                renderHelpStep();
            }
        }
    }, 100);
};

console.log('🎨 Design enhancements loaded: Floating button, improved help navigation, startup-level polish');


// ============================================================================
// SIMPLIFIED MODALS - No More Glitches!
// ============================================================================

function showSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        saveSettings();
    }
}

function showQuickTips() {
    const toast = document.getElementById('quick-tips-toast');
    if (toast) {
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('animate-slide-in-right');
        }, 10);
    }
}

function closeQuickTips() {
    const toast = document.getElementById('quick-tips-toast');
    if (toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.classList.add('hidden');
            toast.style.opacity = '';
            toast.style.transform = '';
        }, 300);
    }
}

// Show quick tips on first visit
setTimeout(() => {
    if (!localStorage.getItem('tipsShown')) {
        showQuickTips();
        localStorage.setItem('tipsShown', 'true');
        setTimeout(closeQuickTips, 8000);
    }
}, 2000);

// ============================================================================
// ADVANCED FEATURES - Make it More Impressive!
// ============================================================================

// Feature 1: Smart Content Analysis
function analyzeContent(text) {
    const analysis = {
        type: 'general',
        complexity: 'medium',
        topics: [],
        hasEquations: false,
        hasDiagrams: false,
        wordCount: 0,
        readingTime: 0
    };
    
    if (!text) return analysis;
    
    // Detect content type
    if (text.match(/[=+\-*/^²³√∫∑]/g) || text.match(/\b\w+²\b/)) {
        analysis.hasEquations = true;
        analysis.type = 'mathematical';
    }
    
    if (text.match(/→|arrow|diagram|figure|chart|graph|cycle|process/i)) {
        analysis.hasDiagrams = true;
        analysis.type = 'visual';
    }
    
    // Calculate metrics
    const words = text.split(/\s+/).filter(w => w.length > 0);
    analysis.wordCount = words.length;
    analysis.readingTime = Math.ceil(words.length / 200); // 200 words per minute
    
    // Extract topics (simple keyword extraction)
    const keywords = ['photosynthesis', 'theorem', 'equation', 'cycle', 'process', 'energy', 'water', 'plant', 'math', 'science'];
    analysis.topics = keywords.filter(k => text.toLowerCase().includes(k));
    
    // Determine complexity
    const complexWords = words.filter(w => w.length > 10).length;
    const complexityRatio = complexWords / words.length;
    if (complexityRatio > 0.2) analysis.complexity = 'high';
    else if (complexityRatio < 0.1) analysis.complexity = 'low';
    
    return analysis;
}

// Feature 2: Reading Progress Tracker
let readingProgress = {
    startTime: null,
    pauseTime: null,
    totalTime: 0,
    completionPercentage: 0
};

function startReadingTracking() {
    readingProgress.startTime = Date.now();
    showToast('📖 Reading session started', 'info');
}

function updateReadingProgress(percentage) {
    readingProgress.completionPercentage = percentage;
    if (percentage >= 100) {
        const totalMinutes = Math.round((Date.now() - readingProgress.startTime) / 60000);
        showToast(`🎉 Completed! Reading time: ${totalMinutes} min`, 'success');
        addToSessionHistory(state.pages[state.currentPageIndex]?.title, state.ageLevel);
    }
}

// Feature 3: Smart Suggestions
function generateSmartSuggestions(analysis) {
    const suggestions = [];
    
    if (analysis.hasEquations) {
        suggestions.push({
            icon: '🔢',
            title: 'Math Content Detected',
            action: 'Try Age 12+ for better equation explanations',
            color: 'blue'
        });
    }
    
    if (analysis.hasDiagrams) {
        suggestions.push({
            icon: '🎯',
            title: 'Visual Content Found',
            action: 'Use "Select Region" to focus on specific diagrams',
            color: 'purple'
        });
    }
    
    if (analysis.complexity === 'high') {
        suggestions.push({
            icon: '📚',
            title: 'Complex Content',
            action: 'Consider starting with Age 8 explanation first',
            color: 'orange'
        });
    }
    
    if (analysis.readingTime > 5) {
        suggestions.push({
            icon: '⏱️',
            title: `${analysis.readingTime} min read`,
            action: 'Use audio player to listen while reading',
            color: 'green'
        });
    }
    
    return suggestions;
}

function showSmartSuggestions(suggestions) {
    if (suggestions.length === 0) return;
    
    const container = document.createElement('div');
    container.className = 'fixed bottom-24 right-6 max-w-sm space-y-2 z-40';
    container.id = 'smart-suggestions';
    
    suggestions.forEach((sug, index) => {
        setTimeout(() => {
            const card = document.createElement('div');
            card.className = `bg-white rounded-xl shadow-lg p-4 border-l-4 border-${sug.color}-500 animate-slide-in-right`;
            card.innerHTML = `
                <div class="flex items-start gap-3">
                    <span class="text-2xl">${sug.icon}</span>
                    <div class="flex-1">
                        <div class="font-semibold text-gray-900 text-sm">${sug.title}</div>
                        <div class="text-xs text-gray-600 mt-1">${sug.action}</div>
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">×</button>
                </div>
            `;
            container.appendChild(card);
            
            setTimeout(() => card.remove(), 10000);
        }, index * 500);
    });
    
    document.body.appendChild(container);
    setTimeout(() => container.remove(), 15000);
}

// Feature 4: Enhanced Explanation with Analysis
const originalGenerateExplanation2 = generateExplanation;
generateExplanation = async function() {
    await originalGenerateExplanation2();
    
    // Add content analysis
    if (state.ocrText) {
        const analysis = analyzeContent(state.ocrText);
        const suggestions = generateSmartSuggestions(analysis);
        
        // Show analysis badge
        const explanationPanel = document.getElementById('explanation-content');
        if (explanationPanel && !document.getElementById('content-analysis-badge')) {
            const badge = document.createElement('div');
            badge.id = 'content-analysis-badge';
            badge.className = 'mt-4 p-4 bg-gradient-to-r from-primary-50 to-purple-50 rounded-xl border border-primary-200';
            badge.innerHTML = `
                <div class="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2">
                    <span>📊</span> Content Analysis
                </div>
                <div class="grid grid-cols-3 gap-2 text-xs">
                    <div class="bg-white rounded-lg p-2 text-center">
                        <div class="font-bold text-primary-600">${analysis.wordCount}</div>
                        <div class="text-gray-600">Words</div>
                    </div>
                    <div class="bg-white rounded-lg p-2 text-center">
                        <div class="font-bold text-purple-600">${analysis.readingTime} min</div>
                        <div class="text-gray-600">Read Time</div>
                    </div>
                    <div class="bg-white rounded-lg p-2 text-center">
                        <div class="font-bold text-pink-600">${analysis.complexity}</div>
                        <div class="text-gray-600">Level</div>
                    </div>
                </div>
            `;
            explanationPanel.appendChild(badge);
        }
        
        // Show smart suggestions
        if (suggestions.length > 0) {
            setTimeout(() => showSmartSuggestions(suggestions), 2000);
        }
        
        // Start reading tracking
        startReadingTracking();
    }
};

// Feature 5: Bookmark System
let bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');

function addBookmark() {
    const page = state.pages[state.currentPageIndex];
    if (!page) return;
    
    const bookmark = {
        id: Date.now(),
        pageTitle: page.title,
        ageLevel: state.ageLevel,
        explanation: state.explanation.substring(0, 200) + '...',
        timestamp: new Date().toISOString()
    };
    
    bookmarks.unshift(bookmark);
    bookmarks = bookmarks.slice(0, 10); // Keep last 10
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    
    showToast('🔖 Bookmarked!', 'success');
}

function showBookmarks() {
    if (bookmarks.length === 0) {
        showToast('No bookmarks yet', 'info');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4';
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.innerHTML = `
        <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-[80vh] overflow-y-auto">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-900">🔖 Your Bookmarks</h2>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-gray-600 text-3xl">&times;</button>
            </div>
            <div class="space-y-3">
                ${bookmarks.map(b => `
                    <div class="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div class="font-semibold text-gray-900">${b.pageTitle}</div>
                        <div class="text-sm text-gray-600 mt-1">${b.explanation}</div>
                        <div class="text-xs text-gray-500 mt-2">${new Date(b.timestamp).toLocaleDateString()} • ${b.ageLevel.replace('age', 'Age ')}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Add bookmark button to explanation panel
setTimeout(() => {
    const explanationPanel = document.querySelector('#explanation-content');
    if (explanationPanel && !document.getElementById('bookmark-btn')) {
        const btnContainer = document.createElement('div');
        btnContainer.className = 'mt-4 flex gap-2';
        btnContainer.innerHTML = `
            <button id="bookmark-btn" onclick="addBookmark()" class="px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-lg text-sm font-medium transition-colors">
                🔖 Bookmark
            </button>
            <button onclick="showBookmarks()" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition-colors">
                📚 View All
            </button>
        `;
        explanationPanel.appendChild(btnContainer);
    }
}, 3000);

// Feature 6: Comparison Mode
function enableComparisonMode() {
    showToast('🔄 Comparison mode: Generate explanations at different age levels to compare', 'info');
    // This would allow side-by-side comparison of explanations
}

console.log('🚀 Advanced features loaded: Content analysis, Smart suggestions, Bookmarks, Reading tracker');
console.log('💡 Quick tips available - click the lightbulb icon!');


// ============================================================================
// ADDITIONAL ADVANCED FEATURES
// ============================================================================

// Feature 7: Study Timer
let studyTimer = {
    startTime: null,
    elapsed: 0,
    interval: null
};

function startStudyTimer() {
    if (studyTimer.interval) return;
    
    studyTimer.startTime = Date.now();
    studyTimer.interval = setInterval(() => {
        studyTimer.elapsed = Math.floor((Date.now() - studyTimer.startTime) / 1000);
        updateStudyTimerDisplay();
    }, 1000);
}

function updateStudyTimerDisplay() {
    const minutes = Math.floor(studyTimer.elapsed / 60);
    const seconds = studyTimer.elapsed % 60;
    // Could display this in a corner badge
}

// Feature 8: Difficulty Meter
function calculateDifficultyScore(text) {
    if (!text) return 0;
    
    const words = text.split(/\s+/);
    const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / words.length;
    const longWords = words.filter(w => w.length > 10).length;
    const sentences = text.split(/[.!?]+/).length;
    const avgSentenceLength = words.length / sentences;
    
    // Simple difficulty score (0-100)
    let score = 0;
    score += Math.min(avgWordLength * 5, 30);
    score += Math.min((longWords / words.length) * 100, 30);
    score += Math.min(avgSentenceLength * 2, 40);
    
    return Math.min(Math.round(score), 100);
}

function showDifficultyMeter(score) {
    const color = score < 30 ? 'green' : score < 60 ? 'yellow' : 'red';
    const label = score < 30 ? 'Easy' : score < 60 ? 'Medium' : 'Hard';
    
    return `
        <div class="flex items-center gap-2">
            <div class="flex-1 bg-gray-200 rounded-full h-2">
                <div class="bg-${color}-500 h-2 rounded-full transition-all duration-500" style="width: ${score}%"></div>
            </div>
            <span class="text-xs font-semibold text-${color}-600">${label}</span>
        </div>
    `;
}

// Feature 9: Quick Actions Menu
function showQuickActions() {
    const menu = document.createElement('div');
    menu.className = 'fixed bottom-28 right-8 bg-white rounded-2xl shadow-2xl p-4 z-40 border-2 border-primary-200';
    menu.innerHTML = `
        <div class="space-y-2 min-w-[200px]">
            <button onclick="generateExplanation(); this.closest('.fixed').remove()" class="w-full px-4 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg text-left text-sm font-medium transition-colors">
                ✨ Explain Page
            </button>
            <button onclick="addBookmark(); this.closest('.fixed').remove()" class="w-full px-4 py-2 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-left text-sm font-medium transition-colors">
                🔖 Bookmark
            </button>
            <button onclick="downloadTranscript(); this.closest('.fixed').remove()" class="w-full px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-left text-sm font-medium transition-colors">
                📥 Export
            </button>
            <button onclick="showBookmarks(); this.closest('.fixed').remove()" class="w-full px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-left text-sm font-medium transition-colors">
                📚 Bookmarks
            </button>
            <button onclick="this.closest('.fixed').remove()" class="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-left text-sm font-medium transition-colors">
                ✕ Close
            </button>
        </div>
    `;
    document.body.appendChild(menu);
    
    // Auto-close after 10 seconds
    setTimeout(() => menu.remove(), 10000);
}

// Feature 10: Highlight Important Terms
function highlightImportantTerms(text) {
    const importantTerms = [
        'photosynthesis', 'chlorophyll', 'oxygen', 'carbon dioxide',
        'theorem', 'hypotenuse', 'equation', 'formula',
        'evaporation', 'condensation', 'precipitation', 'cycle',
        'energy', 'process', 'reaction', 'molecule'
    ];
    
    let highlighted = text;
    importantTerms.forEach(term => {
        const regex = new RegExp(`\\b${term}\\b`, 'gi');
        highlighted = highlighted.replace(regex, `<mark class="bg-yellow-200 px-1 rounded">$&</mark>`);
    });
    
    return highlighted;
}

// Feature 11: Reading Level Indicator
function getReadingLevel(text) {
    const words = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).length;
    const syllables = text.split(/[aeiouy]+/gi).length; // Rough estimate
    
    // Flesch-Kincaid Grade Level (simplified)
    const gradeLevel = 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;
    
    return Math.max(1, Math.min(Math.round(gradeLevel), 18));
}

// Feature 12: Study Statistics
function getStudyStats() {
    const stats = {
        totalSessions: JSON.parse(localStorage.getItem('sessionHistory') || '[]').length,
        totalBookmarks: bookmarks.length,
        totalFeedback: JSON.parse(localStorage.getItem('feedback') || '[]').length,
        favoriteLevel: state.ageLevel,
        totalTime: studyTimer.elapsed
    };
    
    return stats;
}

function showStudyStats() {
    const stats = getStudyStats();
    showToast(`📊 ${stats.totalSessions} sessions • ${stats.totalBookmarks} bookmarks • ${Math.floor(stats.totalTime/60)} min`, 'info');
}

// Add quick actions to floating button
const floatingBtn = document.getElementById('floating-upload-btn');
if (floatingBtn) {
    floatingBtn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showQuickActions();
    });
}

console.log('✨ All advanced features loaded!');
console.log('🎯 New features: Content analysis, Smart suggestions, Bookmarks, Study timer, Quick actions');
console.log('💡 Right-click the + button for quick actions menu!');




// ============================================================================
// COMPENSATE FOR OCR - ADVANCED FEATURES
// ============================================================================

// Feature 1: AI-Style Content Summary Generator
function generateContentSummary(text) {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const keyPoints = [];
    
    // Extract key sentences (first, middle, last)
    if (sentences.length > 0) keyPoints.push(sentences[0].trim());
    if (sentences.length > 2) keyPoints.push(sentences[Math.floor(sentences.length / 2)].trim());
    if (sentences.length > 1) keyPoints.push(sentences[sentences.length - 1].trim());
    
    return {
        summary: keyPoints.join('. ') + '.',
        keyPoints: keyPoints.length,
        mainTopic: extractMainTopic(text)
    };
}

function extractMainTopic(text) {
    const topics = {
        'photosynthesis': ['photosynthesis', 'chlorophyll', 'plant', 'sunlight', 'oxygen'],
        'mathematics': ['equation', 'formula', 'theorem', 'calculate', 'solve'],
        'water cycle': ['water', 'evaporation', 'condensation', 'precipitation', 'cycle'],
        'physics': ['force', 'energy', 'motion', 'velocity', 'acceleration'],
        'chemistry': ['molecule', 'atom', 'reaction', 'element', 'compound'],
        'biology': ['cell', 'organism', 'DNA', 'evolution', 'species']
    };
    
    const lower = text.toLowerCase();
    for (const [topic, keywords] of Object.entries(topics)) {
        if (keywords.some(kw => lower.includes(kw))) {
            return topic;
        }
    }
    return 'general science';
}

// Feature 2: Interactive Concept Map Generator
function generateConceptMap(text) {
    const concepts = extractConcepts(text);
    displayConceptMap(concepts);
}

function extractConcepts(text) {
    const lower = text.toLowerCase();
    const concepts = [];
    
    // Science concepts
    if (lower.includes('photosynthesis')) {
        concepts.push(
            { name: 'Sunlight', icon: '☀️', color: 'yellow' },
            { name: 'Water', icon: '💧', color: 'blue' },
            { name: 'CO₂', icon: '🌫️', color: 'gray' },
            { name: 'Oxygen', icon: '💨', color: 'cyan' },
            { name: 'Glucose', icon: '🍬', color: 'pink' }
        );
    } else if (lower.includes('pythagorean') || lower.includes('theorem')) {
        concepts.push(
            { name: 'Right Triangle', icon: '📐', color: 'blue' },
            { name: 'Hypotenuse', icon: '📏', color: 'red' },
            { name: 'a² + b² = c²', icon: '🔢', color: 'purple' }
        );
    } else if (lower.includes('water') && lower.includes('cycle')) {
        concepts.push(
            { name: 'Evaporation', icon: '☁️', color: 'blue' },
            { name: 'Condensation', icon: '💧', color: 'cyan' },
            { name: 'Precipitation', icon: '🌧️', color: 'indigo' },
            { name: 'Collection', icon: '🌊', color: 'blue' }
        );
    } else {
        // Generic concepts
        concepts.push(
            { name: 'Main Idea', icon: '💡', color: 'yellow' },
            { name: 'Key Points', icon: '📌', color: 'red' },
            { name: 'Examples', icon: '📝', color: 'green' }
        );
    }
    
    return concepts;
}

function displayConceptMap(concepts) {
    const container = document.createElement('div');
    container.className = 'mt-4 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200';
    container.innerHTML = `
        <div class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-xl">🗺️</span>
            <span>Concept Map</span>
        </div>
        <div class="flex flex-wrap gap-3 justify-center">
            ${concepts.map((c, i) => `
                <div class="concept-node bg-${c.color}-100 border-2 border-${c.color}-300 rounded-xl p-3 text-center transform hover:scale-110 transition-all duration-200 shadow-md hover:shadow-lg" style="animation: fadeInUp 0.5s ease-out ${i * 0.1}s both;">
                    <div class="text-3xl mb-1">${c.icon}</div>
                    <div class="text-xs font-semibold text-gray-700">${c.name}</div>
                </div>
            `).join('')}
        </div>
        <div class="mt-3 text-xs text-center text-gray-600">
            💡 Visual representation of key concepts
        </div>
    `;
    
    const explanationContent = document.getElementById('explanation-content');
    if (explanationContent) {
        explanationContent.appendChild(container);
    }
}

// Feature 3: Difficulty Meter with Visual Indicator
function displayDifficultyMeter(complexity) {
    const difficultyScores = {
        'low': { score: 30, label: 'Easy', color: 'green', emoji: '😊' },
        'medium': { score: 60, label: 'Medium', color: 'yellow', emoji: '🤔' },
        'high': { score: 90, label: 'Hard', color: 'red', emoji: '🧠' }
    };
    
    const diff = difficultyScores[complexity] || difficultyScores['medium'];
    
    const meter = document.createElement('div');
    meter.className = 'mt-4 p-4 bg-white rounded-xl border-2 border-gray-200 shadow-sm';
    meter.innerHTML = `
        <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-gray-700">📊 Difficulty Level</span>
            <span class="text-2xl">${diff.emoji}</span>
        </div>
        <div class="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 opacity-30"></div>
            <div class="absolute h-full bg-${diff.color}-500 rounded-full transition-all duration-1000 ease-out" style="width: 0%; animation: fillMeter 1s ease-out forwards; animation-delay: 0.3s; --target-width: ${diff.score}%;"></div>
        </div>
        <div class="flex justify-between mt-2 text-xs text-gray-600">
            <span>Easy</span>
            <span class="font-bold text-${diff.color}-600">${diff.label}</span>
            <span>Hard</span>
        </div>
    `;
    
    const explanationContent = document.getElementById('explanation-content');
    if (explanationContent) {
        explanationContent.appendChild(meter);
    }
}

// Feature 4: Related Topics Suggestions
function generateRelatedTopics(mainTopic) {
    const relatedTopicsMap = {
        'photosynthesis': [
            { name: 'Cellular Respiration', icon: '🫁' },
            { name: 'Plant Biology', icon: '🌱' },
            { name: 'Carbon Cycle', icon: '♻️' }
        ],
        'mathematics': [
            { name: 'Geometry', icon: '📐' },
            { name: 'Algebra', icon: '🔢' },
            { name: 'Trigonometry', icon: '📊' }
        ],
        'water cycle': [
            { name: 'Weather Patterns', icon: '🌤️' },
            { name: 'Climate Science', icon: '🌍' },
            { name: 'Ecosystems', icon: '🌿' }
        ]
    };
    
    const topics = relatedTopicsMap[mainTopic] || [
        { name: 'Related Concept 1', icon: '📚' },
        { name: 'Related Concept 2', icon: '📖' },
        { name: 'Related Concept 3', icon: '📝' }
    ];
    
    displayRelatedTopics(topics);
}

function displayRelatedTopics(topics) {
    const container = document.createElement('div');
    container.className = 'mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200';
    container.innerHTML = `
        <div class="text-sm font-bold text-gray-800 mb-3">🔗 Related Topics to Explore</div>
        <div class="space-y-2">
            ${topics.map(t => `
                <div class="flex items-center gap-3 p-2 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <span class="text-2xl">${t.icon}</span>
                    <span class="text-sm font-medium text-gray-700">${t.name}</span>
                    <span class="ml-auto text-blue-500">→</span>
                </div>
            `).join('')}
        </div>
    `;
    
    const explanationContent = document.getElementById('explanation-content');
    if (explanationContent) {
        explanationContent.appendChild(container);
    }
}

// Feature 5: Learning Path Progress
function displayLearningPath(ageLevel) {
    const paths = {
        'age8': ['Basic Concepts', 'Simple Examples', 'Fun Activities'],
        'age12': ['Core Principles', 'Real-World Applications', 'Practice Problems'],
        'age16': ['Advanced Theory', 'Complex Analysis', 'Research Topics'],
        'adult': ['Professional Context', 'Teaching Strategies', 'Advanced Research']
    };
    
    const steps = paths[ageLevel] || paths['age12'];
    
    const container = document.createElement('div');
    container.className = 'mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200';
    container.innerHTML = `
        <div class="text-sm font-bold text-gray-800 mb-3">🎯 Your Learning Path</div>
        <div class="space-y-2">
            ${steps.map((step, i) => `
                <div class="flex items-center gap-3">
                    <div class="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center justify-center font-bold text-sm">
                        ${i + 1}
                    </div>
                    <div class="flex-1 p-2 bg-white rounded-lg text-sm font-medium text-gray-700">
                        ${step}
                    </div>
                    <div class="text-green-500 text-xl">${i === 0 ? '✓' : '○'}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    const explanationContent = document.getElementById('explanation-content');
    if (explanationContent) {
        explanationContent.appendChild(container);
    }
}

// Feature 6: Interactive Quiz Generator
function generateQuickQuiz(topic) {
    const quizzes = {
        'photosynthesis': [
            { q: 'What do plants need for photosynthesis?', a: 'Sunlight, water, and CO₂' },
            { q: 'What gas do plants release?', a: 'Oxygen' }
        ],
        'mathematics': [
            { q: 'In a right triangle, what is the longest side called?', a: 'Hypotenuse' },
            { q: 'What does a² + b² equal?', a: 'c²' }
        ],
        'water cycle': [
            { q: 'What is it called when water turns to vapor?', a: 'Evaporation' },
            { q: 'What is rain, snow, or hail called?', a: 'Precipitation' }
        ]
    };
    
    const questions = quizzes[topic] || [
        { q: 'What is the main idea of this topic?', a: 'Check the explanation above' }
    ];
    
    displayQuickQuiz(questions);
}

function displayQuickQuiz(questions) {
    const container = document.createElement('div');
    container.className = 'mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200';
    container.innerHTML = `
        <div class="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span class="text-xl">❓</span>
            <span>Quick Quiz - Test Your Understanding</span>
        </div>
        <div class="space-y-3">
            ${questions.map((q, i) => `
                <div class="quiz-item p-3 bg-white rounded-lg border border-green-200">
                    <div class="font-semibold text-sm text-gray-800 mb-2">Q${i + 1}: ${q.q}</div>
                    <button onclick="this.nextElementSibling.classList.toggle('hidden')" class="text-xs px-3 py-1 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
                        Show Answer
                    </button>
                    <div class="hidden mt-2 p-2 bg-green-100 rounded text-sm text-green-800">
                        ✓ ${q.a}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    const explanationContent = document.getElementById('explanation-content');
    if (explanationContent) {
        explanationContent.appendChild(container);
    }
}

// Feature 7: Text-to-Speech with Word Highlighting
let currentWordIndex = 0;
let explanationWords = [];

function enhancedPlayAudio() {
    if (!state.explanation) return;
    
    const btn = document.getElementById('play-btn');
    
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
        btn.textContent = '▶';
        btn.classList.remove('animate-pulse');
        removeWordHighlights();
        return;
    }
    
    // Prepare words for highlighting
    explanationWords = state.explanation.split(/\s+/);
    currentWordIndex = 0;
    
    const utterance = new SpeechSynthesisUtterance(state.explanation);
    utterance.rate = state.settings.speed;
    
    // Word boundary event for highlighting
    utterance.onboundary = (event) => {
        if (event.name === 'word') {
            highlightCurrentWord();
        }
    };
    
    utterance.onstart = () => {
        btn.textContent = '⏸';
        btn.classList.add('animate-pulse');
        showToast('🔊 Audio playing with word highlighting', 'info');
    };
    
    utterance.onend = () => {
        btn.textContent = '▶';
        btn.classList.remove('animate-pulse');
        removeWordHighlights();
    };
    
    speechSynthesis.speak(utterance);
}

function highlightCurrentWord() {
    const explanationDiv = document.getElementById('explanation-text');
    if (!explanationDiv || currentWordIndex >= explanationWords.length) return;
    
    // Simple highlighting by wrapping current word
    const words = explanationDiv.textContent.split(/\s+/);
    if (currentWordIndex < words.length) {
        const highlighted = words.map((word, i) => 
            i === currentWordIndex ? `<mark class="bg-yellow-300 animate-pulse">${word}</mark>` : word
        ).join(' ');
        explanationDiv.innerHTML = highlighted;
        currentWordIndex++;
    }
}

function removeWordHighlights() {
    const explanationDiv = document.getElementById('explanation-text');
    if (explanationDiv) {
        explanationDiv.innerHTML = state.explanation.replace(/\n/g, '<br>');
    }
    currentWordIndex = 0;
}

// Feature 8: Progress Celebration
function celebrateProgress() {
    const celebration = document.createElement('div');
    celebration.className = 'fixed inset-0 pointer-events-none z-50 flex items-center justify-center';
    celebration.innerHTML = `
        <div class="text-8xl animate-bounce">
            🎉
        </div>
    `;
    document.body.appendChild(celebration);
    
    setTimeout(() => celebration.remove(), 2000);
    showToast('🎉 Great job! Keep learning!', 'success');
}

// Integrate all features into explanation generation
const originalGenerateExplanationComplete = generateExplanation;
generateExplanation = async function() {
    await originalGenerateExplanationComplete();
    
    // Add all compensating features
    setTimeout(() => {
        const summary = generateContentSummary(state.explanation);
        const concepts = extractConcepts(state.explanation);
        
        // Display features
        generateConceptMap(state.explanation);
        displayDifficultyMeter(state.currentAnalysis?.complexity || 'medium');
        generateRelatedTopics(summary.mainTopic);
        displayLearningPath(state.ageLevel);
        generateQuickQuiz(summary.mainTopic);
        
        // Celebrate after first explanation
        if (!localStorage.getItem('firstExplanationDone')) {
            setTimeout(celebrateProgress, 1000);
            localStorage.setItem('firstExplanationDone', 'true');
        }
    }, 500);
};

// Add CSS animation for meter fill
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fillMeter {
        from { width: 0%; }
        to { width: var(--target-width); }
    }
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

console.log('🚀 OCR Compensation Features Loaded!');
console.log('✨ Added: Concept Maps, Difficulty Meter, Related Topics, Learning Paths, Quick Quiz, Enhanced Audio');

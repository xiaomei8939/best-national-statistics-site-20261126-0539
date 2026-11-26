// NationScope data: the ten most populous countries in the world.
// Every figure is a published World Bank World Development Indicators value
// (CC BY 4.0), retrieved from the World Bank API on 26 November 2026.
// Population, GDP, GDP per capita, GDP growth and land area are 2024;
// life expectancy is 2023, the latest year the Bank publishes for it.
// GDP is in current US dollars. Density is computed from population / land area.

export const WORLD = {
  population2024: 8140897523,
  gdp2024: 111669432109121,
  lifeExpectancy2023: 73.3,
  source: 'World Bank, World Development Indicators',
};

export const COUNTRIES = [
  {
    code: 'IND', name: 'India', capital: 'New Delhi', region: 'South Asia',
    population: 1450935791, gdp: 3760813470501, gdpPerCapita: 2592,
    gdpGrowth: 7.1, lifeExpectancy: 72.0, landAreaKm2: 2973190,
    note: 'Passed China as the world\u2019s most populous country in 2023, according to the United Nations.',
  },
  {
    code: 'CHN', name: 'China', capital: 'Beijing', region: 'East Asia',
    population: 1408975000, gdp: 18729668435848, gdpPerCapita: 13293,
    gdpGrowth: 5.0, lifeExpectancy: 78.0, landAreaKm2: 9388210,
    note: 'The world\u2019s second-largest economy; its population fell for a third straight year in 2024.',
  },
  {
    code: 'USA', name: 'United States', capital: 'Washington, D.C.', region: 'North America',
    population: 340003797, gdp: 29298013000000, gdpPerCapita: 86170,
    gdpGrowth: 2.8, lifeExpectancy: 78.4, landAreaKm2: 9147420,
    note: 'The world\u2019s largest economy, about 26% of world GDP in 2024.',
  },
  {
    code: 'IDN', name: 'Indonesia', capital: 'Jakarta', region: 'Southeast Asia',
    population: 283487931, gdp: 1396301788462, gdpPerCapita: 4925,
    gdpGrowth: 5.0, lifeExpectancy: 71.1, landAreaKm2: 1892410,
    note: 'The world\u2019s fourth most populous country and its largest island nation.',
  },
  {
    code: 'PAK', name: 'Pakistan', capital: 'Islamabad', region: 'South Asia',
    population: 251269164, gdp: 371747087751, gdpPerCapita: 1479,
    gdpGrowth: 3.1, lifeExpectancy: 67.6, landAreaKm2: 770880,
    note: 'The world\u2019s fifth most populous country.',
  },
  {
    code: 'NGA', name: 'Nigeria', capital: 'Abuja', region: 'West Africa',
    population: 232679478, gdp: 252261880140, gdpPerCapita: 1084,
    gdpGrowth: 4.1, lifeExpectancy: 54.5, landAreaKm2: 910770,
    note: 'Africa\u2019s most populous country.',
  },
  {
    code: 'BRA', name: 'Brazil', capital: 'Bras\u00edlia', region: 'South America',
    population: 211998573, gdp: 2185821610690, gdpPerCapita: 10311,
    gdpGrowth: 3.4, lifeExpectancy: 75.8, landAreaKm2: 8358140,
    note: 'South America\u2019s largest country, economy and population.',
  },
  {
    code: 'BGD', name: 'Bangladesh', capital: 'Dhaka', region: 'South Asia',
    population: 173562364, gdp: 450119432069, gdpPerCapita: 2593,
    gdpGrowth: 4.2, lifeExpectancy: 74.7, landAreaKm2: 130170,
    note: 'One of the most densely settled large countries on earth: over 1,300 people per km\u00b2.',
  },
  {
    code: 'JPN', name: 'Japan', capital: 'Tokyo', region: 'East Asia',
    population: 123975371, gdp: 4190008188359, gdpPerCapita: 33797,
    gdpGrowth: -0.2, lifeExpectancy: 84.0, landAreaKm2: 364500,
    note: 'The longest-lived of these ten countries: 84.0 years at birth in 2023.',
  },
  {
    code: 'DEU', name: 'Germany', capital: 'Berlin', region: 'Western Europe',
    population: 83516593, gdp: 4685592577805, gdpPerCapita: 56104,
    gdpGrowth: -0.5, lifeExpectancy: 81.0, landAreaKm2: 349430,
    note: 'Europe\u2019s largest economy; its economy shrank 0.5% in 2024, the most of the ten.',
  },
];

// Indicator definitions, shown on the Indicators page and in table footnotes.
export const INDICATORS = [
  {
    key: 'population', name: 'Population, total', unit: 'people', year: 2024,
    series: 'SP.POP.TOTL',
    what: 'Everyone living in the country at mid-year, whatever their citizenship, as counted by national censuses and the UN Population Division.',
    watch: 'India and China together hold about 35% of humanity; Nigeria is the fastest-growing of the ten.',
  },
  {
    key: 'gdp', name: 'GDP', unit: 'current US$', year: 2024,
    series: 'NY.GDP.MKTP.CD',
    what: 'The market value of everything produced inside the country in a year, converted to dollars at the market exchange rate.',
    watch: 'The United States and China together make about 43% of world output; the other eight share the rest.',
  },
  {
    key: 'gdpPerCapita', name: 'GDP per capita', unit: 'current US$ per person', year: 2024,
    series: 'NY.GDP.PCAP.CD',
    what: 'GDP divided by mid-year population. A rough gauge of average output per person, not of what a typical person earns.',
    watch: 'The gap inside this table is 79-fold: $86,170 in the United States against $1,084 in Nigeria.',
  },
  {
    key: 'gdpGrowth', name: 'GDP growth', unit: '% per year', year: 2024,
    series: 'NY.GDP.MKTP.KD.ZG',
    what: 'How much the volume of production grew (or shrank) in a year, after stripping out price rises.',
    watch: 'India grew fastest of the ten at 7.1%; Germany and Japan shrank slightly.',
  },
  {
    key: 'lifeExpectancy', name: 'Life expectancy at birth', unit: 'years', year: 2023,
    series: 'SP.DYN.LE00.IN',
    what: 'How long a newborn would live if today\u2019s death rates stayed the same all their life. The world average is 73.3 years.',
    watch: 'The spread is nearly 30 years: 84.0 in Japan, 54.5 in Nigeria.',
  },
  {
    key: 'density', name: 'Population density', unit: 'people per km\u00b2', year: 2024,
    series: 'SP.POP.TOTL / AG.LND.TOTL.K2',
    what: 'Population divided by land area. Computed here from the two World Bank series; it says nothing about where inside a country people live.',
    watch: 'Bangladesh packs 1,333 people into each square kilometre; Brazil fits 25.',
  },
];

export function densityOf(c) {
  return c.population / c.landAreaKm2;
}

export function shareOfWorldPopulation(c) {
  return (c.population / WORLD.population2024) * 100;
}

export function shareOfWorldGdp(c) {
  return (c.gdp / WORLD.gdp2024) * 100;
}

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === String(code).toUpperCase());
}

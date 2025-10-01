// Sample GeoJSON data for FRA claims
export const sampleClaimsGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: "fra_1",
        type: "IFR",
        status: "Approved",
        holderName: "Ramesh Kumar",
        village: "Keshkal",
        district: "Raipur",
        state: "Madhya Pradesh",
        area: 2.5,
        submissionDate: "2023-01-15"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [81.6296, 21.2787],
          [81.6306, 21.2787],
          [81.6306, 21.2797],
          [81.6296, 21.2797],
          [81.6296, 21.2787]
        ]]
      }
    },
    {
      type: "Feature",
      properties: {
        id: "fra_2",
        type: "CFR",
        status: "Pending",
        holderName: "Sunita Devi",
        village: "Bastar",
        district: "Bastar",
        state: "Madhya Pradesh",
        area: 5.2,
        submissionDate: "2023-02-20"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [81.7296, 21.3787],
          [81.7316, 21.3787],
          [81.7316, 21.3807],
          [81.7296, 21.3807],
          [81.7296, 21.3787]
        ]]
      }
    }
  ]
}

// Village boundaries sample data
export const sampleVillagesGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "Keshkal",
        district: "Raipur",
        state: "Madhya Pradesh",
        population: 1500,
        tribalPopulation: 1200
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [81.62, 21.27],
          [81.64, 21.27],
          [81.64, 21.29],
          [81.62, 21.29],
          [81.62, 21.27]
        ]]
      }
    }
  ]
}
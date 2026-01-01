import artworksData from "./artworks.json";

// Cast the JSON data to the Artwork type
export const artworks = artworksData;

// Helper function to get an artwork by ID
export const getArtworkById = (id) => {
  return artworks.find((artwork) => artwork.id === id);
};

// Helper function to get an artwork by QR code
export const getArtworkByQRCode = (qrCode) => {
  return artworks.find((artwork) => artwork.qrCode === qrCode);
};

// Helper function to get featured artworks
export const getFeaturedArtworks = () => {
  return artworks.filter((artwork) => artwork.featured);
};

// Helper function to get artworks by category
export const getArtworksByCategory = (category) => {
  return artworks.filter((artwork) => artwork.category === category);
};

// Helper function to get all categories
export const getAllCategories = () => {
  return Array.from(new Set(artworks.map((artwork) => artwork.category)));
};

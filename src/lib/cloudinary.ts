const CLOUDINARY_CLOUD_NAME = "daekf2xyt";

export const getCloudinaryUrl = (publicId: string, transform: string = "") => {
  // If it's a full URL already, return it
  if (publicId.startsWith("http")) return publicId;
  
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transform}/${publicId}`;
};

export const ASSETS = {
  video: "v1778509567/WhatsApp_Video_2026-05-11_at_3.23.57_PM_vpnxy6.mp4",
  sculpture1: "v1778510371/AFRICAN_ART_argoaj.jpg",
  sculpture2: "v1778510373/download_-_2026-05-11T153331.058_cymsv7.jpg",
  fabric1: "v1778510370/download_-_2026-05-11T153540.740_u6bz5x.jpg",
  fabric2: "v1778510369/download_-_2026-05-11T153548.808_iqr5q8.jpg",
};

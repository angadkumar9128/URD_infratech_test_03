export const COMPANY = {
  name: "URD Infratech",
  legalName: "URD Infratech India Pvt Ltd",
  unitName: "A unit of Bihar Associates of Construction",
  ownerName: "Er. Abhishek Raj",
  email: "biharassociatesofconstruction@gmail.com",
  phoneDisplay: "+91 9128949854",
  phoneRaw: "919128949854",
  address: "Near Mahamaya Place and Hotel, Bakrour, Gaya, Bihar 824231, India",
  geo: { lat: 24.6963, lng: 85.0035 },
  mapQuery: "Bihar associates of construction, Bakrour, Gaya, Bihar 824231",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Bihar+associates+of+construction%2C+Bakrour%2C+Gaya%2C+Bihar+824231",
  oldWebsite: "http://biharassociatesofconstruction.com/",
  logoPath: "assets/Logo_image/URD_Infratech_01.png"
};

export const SUPPORTED_LANGUAGE_CODES = [
  "en",
  "hi",
  "bn",
  "mr",
  "te",
  "ta",
  "gu",
  "ur",
  "kn",
  "or",
  "ml",
  "pa",
] as const;

export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGE_CODES)[number];

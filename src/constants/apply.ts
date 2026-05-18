// Quote form fields map
export const APPLY_FIELDS_MAP = [
  { name: "firstName", label: "Voornaam", type: "text" },
  { name: "lastName", label: "Achternaam", type: "text" },
  { name: "email", label: "E-mailadres", type: "email" },
  { name: "phoneNumber", label: "Telefoonnummer", type: "text" },
  { name: "dateOfBirth", label: "Geboortedatum", type: "date" },
  { name: "city", label: "Woonplaats", type: "text" },
  { name: "address", label: "Adres", type: "text" },
  {
    name: "motivation",
    label: "Waarom wil je voor ons werken?",
    type: "textarea",
  },
  {
    name: "importantFamilyMember",
    label: "Welk familielid is belangrijk voor jou en waarom?",
    type: "text",
  },
  {
    name: "improvementPoints",
    label: "Wat zijn je verbeterpunten?",
    type: "textarea",
  },
  {
    name: "workExperience",
    label: "Wat voor werkervaring heb je?",
    type: "textarea",
  },
  {
    name: "incidentDescription",
    label:
      "Omschrijf een incident waar je zelf handelingen hebt moeten uitvoeren.",
    type: "textarea",
  },
  {
    name: "incidentReflection",
    label: "Ben je tevreden met je handelingen? Waar zie je verbetering?",
    type: "textarea",
  },
  {
    name: "descriptionByOthers",
    label: "Hoe zou een persoon die veel voor je betekent jou omschrijven?",
    type: "textarea",
  },
  { name: "strengths", label: "Wat zijn je sterke punten?", type: "textarea" },
  {
    name: "uniqueContribution",
    label: "Wat wordt jouw unieke bijdrage aan ons team?",
    type: "textarea",
  },
  {
    name: "caseHandling",
    label: "Hoe zou je dit aanpakken?",
    type: "textarea",
  },
  {
    name: "applicationRating",
    label: "Hoe zou je het sollicitatieproces beoordelen? (1-10)",
    type: "number",
  },
];

// Application form files
export const APPLY_FILES = [
  { name: "diplomasFile", label: "Diploma's", type: "upload" },
  { name: "coursesFile", label: "Cursussen", type: "upload" },
  { name: "idFile", label: "Identificatie (Paspoort of ID)", type: "upload" },
  { name: "licenseFile", label: "Rijbewijs", type: "upload" },
  { name: "bankCardFile", label: "Bankpas", type: "upload" },
  { name: "photoFile", label: "Pasfoto", type: "upload" },
];

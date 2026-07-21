export const SERVICES_STORAGE_KEY =
  "glow-nailstudio-services-v1";

export const SERVICES_UPDATED_EVENT =
  "glow-services-updated";

export const serviceCategories = [
  "Maniküre",
  "Gel & Modellage",
  "Nail Design",
  "Pediküre",
] as const;

export type ServiceCategory =
  (typeof serviceCategories)[number];

export type StudioService = {
  id: number;
  name: string;
  category: ServiceCategory;
  duration: number;
  price: number;
  description: string;
  active: boolean;
  featured: boolean;
};

export const defaultServices: StudioService[] = [
  {
    id: 1,
    name: "Klassische Maniküre",
    category: "Maniküre",
    duration: 45,
    price: 35,
    description:
      "Professionelle Nagelpflege mit Feilen, Formen und Pflege der Nagelhaut.",
    active: true,
    featured: false,
  },
  {
    id: 2,
    name: "Maniküre mit Shellac",
    category: "Maniküre",
    duration: 60,
    price: 49,
    description:
      "Gepflegte Nägel mit langanhaltender Shellac-Farbe und glänzendem Finish.",
    active: true,
    featured: true,
  },
  {
    id: 3,
    name: "Gelmodellage Neuset",
    category: "Gel & Modellage",
    duration: 120,
    price: 79,
    description:
      "Individuelle Gelmodellage mit professioneller Formgebung und Farbauswahl.",
    active: true,
    featured: true,
  },
  {
    id: 4,
    name: "Gelmodellage Auffüllen",
    category: "Gel & Modellage",
    duration: 90,
    price: 59,
    description:
      "Auffüllen der vorhandenen Gelmodellage inklusive Formkorrektur.",
    active: true,
    featured: false,
  },
  {
    id: 5,
    name: "Naturnagelverstärkung",
    category: "Gel & Modellage",
    duration: 75,
    price: 55,
    description:
      "Schonende Verstärkung des Naturnagels für mehr Stabilität im Alltag.",
    active: true,
    featured: false,
  },
  {
    id: 6,
    name: "Individuelles Nail Design",
    category: "Nail Design",
    duration: 30,
    price: 15,
    description:
      "Verzierungen, Glitzer, feine Linien oder kreative Designs nach Wunsch.",
    active: true,
    featured: false,
  },
  {
    id: 7,
    name: "Kosmetische Pediküre",
    category: "Pediküre",
    duration: 60,
    price: 45,
    description:
      "Pflegende Behandlung für schöne und gepflegte Füße.",
    active: true,
    featured: false,
  },
];

export function getDefaultServices(): StudioService[] {
  return defaultServices.map((service) => ({
    ...service,
  }));
}

function isServiceCategory(
  value: unknown,
): value is ServiceCategory {
  return serviceCategories.includes(
    value as ServiceCategory,
  );
}

function normalizeService(
  value: unknown,
): StudioService | null {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return null;
  }

  const record = value as Record<string, unknown>;

  if (
    typeof record.id !== "number" ||
    typeof record.name !== "string" ||
    !isServiceCategory(record.category) ||
    typeof record.duration !== "number" ||
    typeof record.price !== "number" ||
    typeof record.description !== "string" ||
    typeof record.active !== "boolean" ||
    typeof record.featured !== "boolean"
  ) {
    return null;
  }

  if (
    !Number.isFinite(record.id) ||
    !Number.isFinite(record.duration) ||
    !Number.isFinite(record.price) ||
    record.duration <= 0 ||
    record.price < 0
  ) {
    return null;
  }

  return {
    id: record.id,
    name: record.name,
    category: record.category,
    duration: record.duration,
    price: record.price,
    description: record.description,
    active: record.active,
    featured: record.featured,
  };
}

export function loadServicesFromStorage(): StudioService[] {
  if (typeof window === "undefined") {
    return getDefaultServices();
  }

  try {
    const storedValue = window.localStorage.getItem(
      SERVICES_STORAGE_KEY,
    );

    if (!storedValue) {
      return getDefaultServices();
    }

    const parsedValue = JSON.parse(
      storedValue,
    ) as unknown;

    if (!Array.isArray(parsedValue)) {
      return getDefaultServices();
    }

    const normalizedServices = parsedValue
      .map(normalizeService)
      .filter(
        (
          service,
        ): service is StudioService =>
          service !== null,
      );

    if (normalizedServices.length === 0) {
      return getDefaultServices();
    }

    return normalizedServices;
  } catch {
    return getDefaultServices();
  }
}

export function saveServicesToStorage(
  services: StudioService[],
) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      SERVICES_STORAGE_KEY,
      JSON.stringify(services),
    );

    window.dispatchEvent(
      new CustomEvent(SERVICES_UPDATED_EVENT),
    );
  } catch {
    // Die Seite bleibt auch dann benutzbar,
    // wenn localStorage blockiert ist.
  }
}
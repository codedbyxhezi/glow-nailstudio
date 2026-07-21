"use client";

import Link from "next/link";
import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getDefaultServices,
  loadServicesFromStorage,
  saveServicesToStorage,
  serviceCategories,
  SERVICES_STORAGE_KEY,
  type ServiceCategory,
  type StudioService,
} from "@/lib/services-data";
import styles from "./AdminServices.module.css";

type ServiceForm = {
  name: string;
  category: ServiceCategory;
  duration: string;
  price: string;
  description: string;
  active: boolean;
  featured: boolean;
};

const emptyForm: ServiceForm = {
  name: "",
  category: serviceCategories[0],
  duration: "60",
  price: "",
  description: "",
  active: true,
  featured: false,
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(price);
}

export default function AdminServices() {
  const [services, setServices] = useState<
    StudioService[]
  >(getDefaultServices);

  const [storageReady, setStorageReady] =
    useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [categoryFilter, setCategoryFilter] =
    useState<"Alle" | ServiceCategory>("Alle");

  const [modalOpen, setModalOpen] = useState(false);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [form, setForm] =
    useState<ServiceForm>(emptyForm);

  const [formMessage, setFormMessage] =
    useState("");

  useEffect(() => {
    setServices(loadServicesFromStorage());
    setStorageReady(true);

    const handleStorage = (
      event: StorageEvent,
    ) => {
      if (
        event.key === SERVICES_STORAGE_KEY ||
        event.key === null
      ) {
        setServices(loadServicesFromStorage());
      }
    };

    window.addEventListener(
      "storage",
      handleStorage,
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage,
      );
    };
  }, []);

  useEffect(() => {
    if (!storageReady) {
      return;
    }

    saveServicesToStorage(services);
  }, [services, storageReady]);

  const filteredServices = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLowerCase();

    return services.filter((service) => {
      const matchesCategory =
        categoryFilter === "Alle" ||
        service.category === categoryFilter;

      const matchesSearch =
        !normalizedSearch ||
        service.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        service.description
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [
    categoryFilter,
    searchTerm,
    services,
  ]);

  const statistics = useMemo(() => {
    return {
      total: services.length,

      active: services.filter(
        (service) => service.active,
      ).length,

      featured: services.filter(
        (service) => service.featured,
      ).length,

      averagePrice:
        services.length > 0
          ? services.reduce(
              (sum, service) =>
                sum + service.price,
              0,
            ) / services.length
          : 0,
    };
  }, [services]);

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setEditingId(null);
        setForm(emptyForm);
        setFormMessage("");
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [modalOpen]);

  const updateForm = <
    Field extends keyof ServiceForm,
  >(
    field: Field,
    value: ServiceForm[Field],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const openCreateModal = () => {
    setEditingId(null);

    setForm({
      ...emptyForm,
    });

    setFormMessage("");
    setModalOpen(true);
  };

  const openEditModal = (
    service: StudioService,
  ) => {
    setEditingId(service.id);

    setForm({
      name: service.name,
      category: service.category,
      duration: String(service.duration),
      price: String(service.price),
      description: service.description,
      active: service.active,
      featured: service.featured,
    });

    setFormMessage("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);

    setForm({
      ...emptyForm,
    });

    setFormMessage("");
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const normalizedName = form.name.trim();

    const numericPrice = Number(
      form.price.replace(",", "."),
    );

    const numericDuration = Number(
      form.duration,
    );

    if (
      !normalizedName ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      setFormMessage(
        "Bitte gib einen Namen und einen gültigen Preis ein.",
      );

      return;
    }

    const duplicateName = services.some(
      (service) =>
        service.id !== editingId &&
        service.name.toLowerCase() ===
          normalizedName.toLowerCase(),
    );

    if (duplicateName) {
      setFormMessage(
        "Eine Leistung mit diesem Namen existiert bereits.",
      );

      return;
    }

    if (editingId !== null) {
      setServices((current) =>
        current.map((service) =>
          service.id === editingId
            ? {
                ...service,
                name: normalizedName,
                category: form.category,
                duration: numericDuration,
                price: numericPrice,
                description:
                  form.description.trim(),
                active: form.active,
                featured: form.featured,
              }
            : service,
        ),
      );
    } else {
      const newService: StudioService = {
        id: Date.now(),
        name: normalizedName,
        category: form.category,
        duration: numericDuration,
        price: numericPrice,
        description:
          form.description.trim(),
        active: form.active,
        featured: form.featured,
      };

      setServices((current) => [
        ...current,
        newService,
      ]);
    }

    closeModal();
  };

  const toggleActive = (id: number) => {
    setServices((current) =>
      current.map((service) =>
        service.id === id
          ? {
              ...service,
              active: !service.active,
            }
          : service,
      ),
    );
  };

  const toggleFeatured = (id: number) => {
    setServices((current) =>
      current.map((service) =>
        service.id === id
          ? {
              ...service,
              featured: !service.featured,
            }
          : service,
      ),
    );
  };

  const removeService = (
    service: StudioService,
  ) => {
    const confirmed = window.confirm(
      `Soll die Leistung „${service.name}“ wirklich entfernt werden?`,
    );

    if (!confirmed) {
      return;
    }

    setServices((current) =>
      current.filter(
        (currentService) =>
          currentService.id !== service.id,
      ),
    );
  };

  const restoreDefaults = () => {
    const confirmed = window.confirm(
      "Sollen alle Leistungen und Preise auf die ursprünglichen Werte zurückgesetzt werden?",
    );

    if (!confirmed) {
      return;
    }

    setServices(getDefaultServices());
    setCategoryFilter("Alle");
    setSearchTerm("");
  };

  return (
    <main className={styles.page}>
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerBrand}>
            <Link
              href="/admin"
              className={styles.logo}
              aria-label="Zur Admin-Übersicht"
            >
              <span className={styles.logoMark}>
                G
              </span>

              <span className={styles.logoText}>
                <strong>GLOW</strong>
                <small>ADMIN</small>
              </span>
            </Link>

            <div className={styles.breadcrumb}>
              <span>/</span>
              <strong>Leistungen</strong>
            </div>
          </div>

          <div className={styles.headerActions}>
            <Link
              href="/admin"
              className={styles.backButton}
            >
              <span aria-hidden="true">←</span>
              Übersicht
            </Link>

            <button
              type="button"
              className={styles.createButton}
              onClick={openCreateModal}
            >
              Neue Leistung
              <span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.intro}>
          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>
              Angebot und Preise
            </span>

            <h1>
              Leistungen
              <span>verwalten.</span>
            </h1>

            <p>
              Pflege Leistungen, Preise, Dauer und
              Beschreibungen deines Studios. Aktive
              Angebote erscheinen automatisch im
              öffentlichen Leistungsbereich.
            </p>
          </div>

          <aside className={styles.demoNotice}>
            <span aria-hidden="true">i</span>

            <div>
              <strong>
                Mit Website verbunden
              </strong>

              <p>
                Änderungen werden in diesem Browser
                gespeichert und direkt unter
                „Leistungen“ auf der Website angezeigt.
              </p>
            </div>
          </aside>
        </section>

        <section
          className={styles.statistics}
          aria-label="Leistungsstatistik"
        >
          <article>
            <span>Leistungen gesamt</span>
            <strong>{statistics.total}</strong>
            <p>In allen Kategorien</p>
          </article>

          <article>
            <span>Aktiv</span>
            <strong>{statistics.active}</strong>
            <p>Auf der Website sichtbar</p>
          </article>

          <article>
            <span>Hervorgehoben</span>
            <strong>
              {statistics.featured}
            </strong>
            <p>Werden zuerst angezeigt</p>
          </article>

          <article>
            <span>Durchschnittspreis</span>
            <strong>
              {formatPrice(
                statistics.averagePrice,
              )}
            </strong>
            <p>Über alle Leistungen</p>
          </article>
        </section>

        <section
          className={styles.servicesSection}
        >
          <div className={styles.sectionHeader}>
            <div>
              <span>Studioangebot</span>
              <h2>Alle Leistungen</h2>
            </div>

            <button
              type="button"
              onClick={openCreateModal}
            >
              Leistung hinzufügen
              <span aria-hidden="true">+</span>
            </button>
          </div>

          <div className={styles.filters}>
            <label className={styles.searchField}>
              <span
                className={styles.visuallyHidden}
              >
                Leistungen durchsuchen
              </span>

              <input
                type="search"
                placeholder="Leistung oder Beschreibung suchen"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value,
                  )
                }
              />

              <span aria-hidden="true">⌕</span>
            </label>

            <div
              className={styles.categoryFilters}
              aria-label="Nach Kategorie filtern"
            >
              {(
                [
                  "Alle",
                  ...serviceCategories,
                ] as const
              ).map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    categoryFilter === category
                      ? styles.activeFilter
                      : ""
                  }
                  onClick={() =>
                    setCategoryFilter(category)
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.servicesGrid}>
            {filteredServices.map(
              (service) => (
                <article
                  className={`${
                    styles.serviceCard
                  } ${
                    !service.active
                      ? styles.inactiveCard
                      : ""
                  }`}
                  key={service.id}
                >
                  <div className={styles.cardTop}>
                    <span
                      className={styles.category}
                    >
                      {service.category}
                    </span>

                    <div className={styles.badges}>
                      {service.featured && (
                        <span
                          className={
                            styles.featuredBadge
                          }
                        >
                          ✦ Highlight
                        </span>
                      )}

                      <span
                        className={`${
                          styles.statusBadge
                        } ${
                          service.active
                            ? styles.activeStatus
                            : styles.inactiveStatus
                        }`}
                      >
                        <i aria-hidden="true" />

                        {service.active
                          ? "Aktiv"
                          : "Inaktiv"}
                      </span>
                    </div>
                  </div>

                  <div
                    className={styles.serviceTitle}
                  >
                    <h3>{service.name}</h3>

                    <strong>
                      {formatPrice(service.price)}
                    </strong>
                  </div>

                  <p
                    className={
                      styles.description
                    }
                  >
                    {service.description ||
                      "Für diese Leistung wurde noch keine Beschreibung hinterlegt."}
                  </p>

                  <div
                    className={styles.serviceMeta}
                  >
                    <div>
                      <small>Dauer</small>

                      <strong>
                        {service.duration} Minuten
                      </strong>
                    </div>

                    <div>
                      <small>Preis</small>

                      <strong>
                        {formatPrice(
                          service.price,
                        )}
                      </strong>
                    </div>
                  </div>

                  <div
                    className={styles.cardActions}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openEditModal(service)
                      }
                    >
                      Bearbeiten
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        toggleFeatured(service.id)
                      }
                    >
                      {service.featured
                        ? "Highlight entfernen"
                        : "Hervorheben"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        toggleActive(service.id)
                      }
                    >
                      {service.active
                        ? "Deaktivieren"
                        : "Aktivieren"}
                    </button>

                    <button
                      type="button"
                      className={
                        styles.deleteButton
                      }
                      onClick={() =>
                        removeService(service)
                      }
                    >
                      Entfernen
                    </button>
                  </div>
                </article>
              ),
            )}

            {filteredServices.length === 0 && (
              <div className={styles.emptyState}>
                <span aria-hidden="true">✦</span>

                <h3>
                  Keine Leistungen gefunden
                </h3>

                <p>
                  Für den aktuellen Filter wurden
                  keine passenden Leistungen
                  gefunden.
                </p>

                <button
                  type="button"
                  onClick={openCreateModal}
                >
                  Neue Leistung anlegen
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={restoreDefaults}
            style={{
              marginTop: "22px",
              border: 0,
              background: "transparent",
              color: "#8a6a43",
              fontSize: "0.58rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Ursprüngliche Leistungen wiederherstellen
          </button>
        </section>
      </div>

      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }
          }}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <div className={styles.modalHeader}>
              <div>
                <span>
                  {editingId === null
                    ? "Neue Leistung"
                    : "Leistung bearbeiten"}
                </span>

                <h2 id="service-modal-title">
                  {editingId === null
                    ? "Leistung hinzufügen"
                    : "Leistung aktualisieren"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Fenster schließen"
              >
                <span />
                <span />
              </button>
            </div>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              <label className={styles.field}>
                <span>Name der Leistung</span>

                <input
                  type="text"
                  placeholder="z. B. Maniküre mit Shellac"
                  value={form.name}
                  onChange={(event) =>
                    updateForm(
                      "name",
                      event.target.value,
                    )
                  }
                  minLength={3}
                  maxLength={80}
                  required
                  autoFocus
                />
              </label>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Kategorie</span>

                  <select
                    value={form.category}
                    onChange={(event) =>
                      updateForm(
                        "category",
                        event.target
                          .value as ServiceCategory,
                      )
                    }
                  >
                    {serviceCategories.map(
                      (category) => (
                        <option
                          value={category}
                          key={category}
                        >
                          {category}
                        </option>
                      ),
                    )}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Dauer</span>

                  <select
                    value={form.duration}
                    onChange={(event) =>
                      updateForm(
                        "duration",
                        event.target.value,
                      )
                    }
                  >
                    <option value="15">
                      15 Minuten
                    </option>

                    <option value="30">
                      30 Minuten
                    </option>

                    <option value="45">
                      45 Minuten
                    </option>

                    <option value="60">
                      60 Minuten
                    </option>

                    <option value="75">
                      75 Minuten
                    </option>

                    <option value="90">
                      90 Minuten
                    </option>

                    <option value="120">
                      120 Minuten
                    </option>

                    <option value="150">
                      150 Minuten
                    </option>
                  </select>
                </label>
              </div>

              <label className={styles.field}>
                <span>Preis in Euro</span>

                <div
                  className={styles.priceInput}
                >
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="z. B. 49,00"
                    value={form.price}
                    onChange={(event) =>
                      updateForm(
                        "price",
                        event.target.value,
                      )
                    }
                    required
                  />

                  <span aria-hidden="true">€</span>
                </div>
              </label>

              <label className={styles.field}>
                <span>Beschreibung</span>

                <textarea
                  placeholder="Kurze Beschreibung der Leistung"
                  value={form.description}
                  onChange={(event) =>
                    updateForm(
                      "description",
                      event.target.value,
                    )
                  }
                  maxLength={280}
                  rows={4}
                />

                <small>
                  {form.description.length}/280
                  Zeichen
                </small>
              </label>

              <div className={styles.switches}>
                <label
                  className={styles.switchField}
                >
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(event) =>
                      updateForm(
                        "active",
                        event.target.checked,
                      )
                    }
                  />

                  <span
                    className={
                      styles.switchControl
                    }
                    aria-hidden="true"
                  />

                  <div>
                    <strong>Aktiv</strong>

                    <p>
                      Die Leistung wird auf der
                      öffentlichen Website angezeigt.
                    </p>
                  </div>
                </label>

                <label
                  className={styles.switchField}
                >
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      updateForm(
                        "featured",
                        event.target.checked,
                      )
                    }
                  />

                  <span
                    className={
                      styles.switchControl
                    }
                    aria-hidden="true"
                  />

                  <div>
                    <strong>Hervorheben</strong>

                    <p>
                      Diese Leistung wird auf der
                      Website zuerst angezeigt.
                    </p>
                  </div>
                </label>
              </div>

              {formMessage && (
                <p
                  className={styles.formMessage}
                  role="alert"
                >
                  <span aria-hidden="true">!</span>
                  {formMessage}
                </p>
              )}

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={closeModal}
                >
                  Abbrechen
                </button>

                <button type="submit">
                  {editingId === null
                    ? "Leistung erstellen"
                    : "Änderungen speichern"}

                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
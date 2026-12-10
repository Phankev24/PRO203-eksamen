import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import './ReportsPage.css'

type ReportsPageProps = {
  onBack: () => void
  onNext: () => void
}

export default function ReportsPage({ onBack, onNext }: ReportsPageProps) {
  const [description, setDescription] = useState('')
  const [place, setPlace] = useState('')
  // Henter bildet som ble valgt på forrige side.
  const [photo, setPhoto] = useState(() => {
    try {
      return sessionStorage.getItem('turnip_avvik_bilde') ?? ''
    } catch {
      return ''
    }
  })
  const [photoError, setPhotoError] = useState(false)
  const [descriptionInvalid, setDescriptionInvalid] = useState(false)

  const descriptionInput = useRef<HTMLTextAreaElement>(null)
  const placeInput = useRef<HTMLInputElement>(null)
  const camera = useRef<HTMLInputElement>(null)
  const gallery = useRef<HTMLInputElement>(null)
  const photoUrls = useRef({ pending: '', preview: '' })
  const hasDescription = description.trim() !== ''

  // Frigjør bildeadressen når brukeren forlater siden.
  useEffect(() => {
    const urls = photoUrls.current
    return () => {
      urls.pending = ''
      if (urls.preview) URL.revokeObjectURL(urls.preview)
    }
  }, [])

  function setPhotoPreview(url: string) {
    const urls = photoUrls.current
    if (urls.preview) URL.revokeObjectURL(urls.preview)
    urls.preview = url
    setPhoto(url)
  }

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    const urls = photoUrls.current
    urls.pending = url
    input.value = ''
    setPhotoError(false)

    // Sjekker at det nye bildet kan vises før det erstatter det forrige.
    const image = new Image()
    image.src = url
    try {
      await image.decode()
    } catch {
      URL.revokeObjectURL(url)
      if (urls.pending === url) setPhotoError(true)
      return
    }

    if (urls.pending === url) setPhotoPreview(url)
    else URL.revokeObjectURL(url)
  }

  function removePhoto() {
    photoUrls.current.pending = ''
    setPhotoPreview('')
    setPhotoError(false)
  }

  function changeDescription(value: string) {
    setDescription(value)
    setDescriptionInvalid(false)
  }

  // Krever en beskrivelse før brukeren går videre til kvitteringen.
  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!hasDescription) {
      setDescriptionInvalid(true)
      descriptionInput.current?.focus()
      return
    }
    onNext()
  }

  return (
    <div className="reports-page" lang="nb">
      <div className="reports-app">
        <header className="reports-header">
          <button
            className="reports-button reports-back"
            type="button"
            aria-label="Tilbake"
            onClick={onBack}
          >
            ‹
          </button>
          <span className="reports-brand">Turnip</span>
        </header>
        <main className="reports-main">
          <h1 className="reports-title">Din anonyme rapport</h1>
          <form className="reports-form" onSubmit={submitReport} noValidate>
            <div className="reports-field">
              <label htmlFor="reports-description">Hva skjedde? (obligatorisk)</label>
              <textarea
                id="reports-description"
                ref={descriptionInput}
                rows={4}
                required
                value={description}
                onChange={event => changeDescription(event.target.value)}
                aria-invalid={descriptionInvalid || undefined}
                aria-describedby="reports-description-error"
                placeholder="For eksempel: Gulvet ved hovedinngangen var vått."
              />
              <p className="reports-error" id="reports-description-error" role="alert" hidden={hasDescription}>
                Beskrivelsen må fylles ut.
              </p>
              <button
                className="reports-button reports-clear"
                type="button"
                disabled={!hasDescription}
                onClick={() => {
                  changeDescription('')
                  descriptionInput.current?.focus()
                }}
              >
                Fjern beskrivelse
              </button>
            </div>

            <fieldset className="reports-field">
              <legend>Bilde (valgfritt)</legend>
              <div className="reports-photo-buttons">
                <button className="reports-button reports-filled" type="button" onClick={() => camera.current?.click()}>Ta bilde</button>
                <button className="reports-button" type="button" onClick={() => gallery.current?.click()}>Velg fra galleri</button>
              </div>
              <input ref={camera} type="file" accept="image/*" capture="environment" onChange={choosePhoto} hidden />
              <input ref={gallery} type="file" accept="image/*" onChange={choosePhoto} hidden />
              {photoError && <p className="reports-error" role="alert">Bildet kunne ikke åpnes. Prøv et annet bilde.</p>}
              {photo && <img className="reports-photo" src={photo} alt="Forhåndsvisning av bildet" />}
              <button className="reports-button reports-clear" type="button" disabled={!photo} onClick={removePhoto}>
                Fjern bilde
              </button>
            </fieldset>

            <div className="reports-field">
              <label htmlFor="reports-place">Sted (valgfritt)</label>
              <input
                id="reports-place"
                ref={placeInput}
                type="text"
                autoComplete="off"
                placeholder="Legg til sted"
                value={place}
                onChange={event => setPlace(event.target.value)}
              />
              <button
                className="reports-button reports-clear"
                type="button"
                disabled={!place.trim()}
                onClick={() => {
                  setPlace('')
                  placeInput.current?.focus()
                }}
              >
                Fjern sted
              </button>
            </div>

            <aside className="reports-note">
              <strong>Hvem ser dette?</strong>
              <p>HMS får rapporten og det du legger ved. Navnet og e-postadressen din følger ikke med.</p>
            </aside>
            <button className="reports-button reports-filled reports-submit" type="submit">Send rapport anonymt</button>
          </form>
        </main>
        <div className="reports-home-indicator" aria-hidden="true" />
      </div>
    </div>
  )
}

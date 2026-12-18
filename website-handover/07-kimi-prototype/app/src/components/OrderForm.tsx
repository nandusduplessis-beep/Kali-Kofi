import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../lib/order'

type Roast = 'Medium Roast' | 'Dark Roast'
type Grind = 'Whole bean' | 'Ground'
type Size = '250 g' | '1 kg'

const sizeOptions: Array<{ value: Size; price: number; query: string }> = [
  { value: '250 g', price: 150, query: '250g' },
  { value: '1 kg', price: 370, query: '1kg' },
]

export default function OrderForm() {
  const requestedSize = new URLSearchParams(window.location.search).get('size')
  const initialSize: Size = requestedSize === '1kg' ? '1 kg' : '250 g'
  const [roast, setRoast] = useState<Roast>('Medium Roast')
  const [grind, setGrind] = useState<Grind>('Ground')
  const [size, setSize] = useState<Size>(initialSize)
  const [quantity, setQuantity] = useState(1)

  const unitPrice = size === '1 kg' ? 370 : 150
  const subtotal = unitPrice * quantity
  const packImage = size === '1 kg' ? '/assets/evergreen-1kg-cutout.webp' : '/assets/evergreen-250-cutout.webp'

  const message = `Hi Kali Kofi, I'd like to place a retail order.

Offer: Phoka & Misuku Highlands retail coffee
Roast: ${roast}
Grind: ${grind}
Size: ${size}
Quantity: ${quantity}
Subtotal: R${subtotal}

Please confirm availability, the final total, and collection/delivery in WhatsApp.`
  const orderUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  return (
    <div className="order-layout">
      <figure className="order-packshot" data-reveal="mask">
        <div className="order-image-wrap">
          <span className="order-stage-mark" aria-hidden="true" />
          <span className="pack-ground-shadow order-ground-shadow" aria-hidden="true" />
          <img className="order-stage-seal" src="/assets/origin-seal.png" alt="Single Origin Coffee Malawi" />
          <img
            key={packImage}
            className="order-pack-image"
            src={packImage}
            alt={`Kali Kofi Medium Roast ground coffee, ${size} pack`}
            width={size === '1 kg' ? 1294 : 1220}
            height={size === '1 kg' ? 1640 : 1500}
          />
        </div>
        <figcaption id="pack-caption">Pack shown: Medium Roast · Ground · {size}</figcaption>
      </figure>

      <div className="order-controls" aria-describedby="pack-caption order-note" data-reveal>
        <fieldset className="choice-group">
          <legend><span>01</span> Roast</legend>
          <div className="choice-row">
            {(['Medium Roast', 'Dark Roast'] as Roast[]).map((option) => (
              <label className="choice-label" key={option}>
                <input type="radio" name="roast" value={option} checked={roast === option} onChange={() => setRoast(option)} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice-group">
          <legend><span>02</span> Size</legend>
          <div className="choice-row">
            {sizeOptions.map((option) => (
              <label className="choice-label size-choice" key={option.value}>
                <input type="radio" name="size" value={option.query} checked={size === option.value} onChange={() => setSize(option.value)} />
                <span>{option.value}<small>R{option.price}</small></span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice-group">
          <legend><span>03</span> Grind</legend>
          <div className="choice-row">
            {(['Whole bean', 'Ground'] as Grind[]).map((option) => (
              <label className="choice-label" key={option}>
                <input type="radio" name="grind" value={option} checked={grind === option} onChange={() => setGrind(option)} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="quantity-row">
          <span className="control-label"><span>04</span> Quantity</span>
          <div className="quantity-control">
            <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))}>
              <Minus aria-hidden="true" size={18} />
            </button>
            <span className="quantity-value" role="status" aria-live="polite" aria-label={`Quantity ${quantity}`}>{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((current) => current + 1)}>
              <Plus aria-hidden="true" size={18} />
            </button>
          </div>
        </div>

        <div className="order-total"><span>Subtotal</span><strong aria-live="polite">R{subtotal}</strong></div>

        <a className="whatsapp-button" href={orderUrl} target="_blank" rel="noreferrer" data-testid="whatsapp-order">
          <span>Prepare order in WhatsApp</span><ArrowUpRight aria-hidden="true" size={19} />
        </a>
        <p className="order-note" id="order-note">
          WhatsApp opens with your order details prepared. Review and send the message yourself. Availability, the final total and collection/delivery are confirmed in WhatsApp.
        </p>
      </div>
    </div>
  )
}

import { TimeSlotPicker } from '@hvilina/web-components';

import { type DetailedHTMLProps, type HTMLAttributes, useEffect, useRef } from 'react';

window.customElements.define("timeslot-picker", TimeSlotPicker)

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'timeslot-picker': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export const TimeslotPicker = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;

    const errorHandler = (event: unknown) => console.log('error', event);
    const timeSlotsUpdateHandler = (event: unknown) => console.log('timeSlotsUpdate', event);
    const reservationIdUpdateHandler = (event: unknown) => {
      // @ts-expect-error 123
      const reservationIdUpdate = event.detail[0];
      console.log("reservationIdUpdate", reservationIdUpdate);
    }

    el.addEventListener('error', errorHandler);
    el.addEventListener('timeSlotsUpdate', timeSlotsUpdateHandler);
    el.addEventListener("reservationIdUpdate", reservationIdUpdateHandler);

    return () => {
      el.removeEventListener('error', errorHandler);
      el.removeEventListener('timeSlotsUpdate', timeSlotsUpdateHandler);
      el.removeEventListener("reservationIdUpdate", reservationIdUpdateHandler);
    };
  }, [])

  return (
    <>
      {/* @ts-expect-error 123 */}
      <timeslot-picker
        ref={ref}
        id="timeslot-picker"
        base-url="https://taim-ui-nuxt.alexeimyshkouski.workers.dev"
        scope="default"
        contract="2"
      >
      {/* @ts-expect-error 123 */}
      </timeslot-picker>
    </>
  )
}

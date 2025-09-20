/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// --- ICONS ---
const ICONS = {
  manager: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.75c0 .414.336.75.75.75h2.25a3 3 0 0 1 3 3v8.25a3 3 0 0 1-3-3H5.25a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3H7.5V5.25Zm0 2.25V9h9V7.5a1.5 1.5 0 0 0-1.5-1.5h-3A1.5 1.5 0 0 0 7.5 7.5Z" clip-rule="evenodd" /></svg>`,
  driver: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" clip-rule="evenodd" /></svg>`,
  admin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 4.94 5.03 11.9a.75.75 0 0 1-1.06-1.06l7.5-7.5Z" /><path d="m12 5.94 6.97 6.97a.75.75 0 0 1 .28.53v6.28a1.5 1.5 0 0 1-1.5 1.5H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v4.5A.75.75 0 0 1 9 21.75H6.75a1.5 1.5 0 0 1-1.5-1.5v-6.28a.75.75 0 0 1 .28-.53L12 5.94Z" /></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.29-.077.431 1.203 1.95 3.05 3.798 4.999 4.998.14.087.331.058.431-.077l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clip-rule="evenodd" /></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Zm-2.25 9c0-.64.166-1.24.46-1.77a7.5 7.5 0 0 1 11.58 0c.294.53.46 1.13.46 1.77A4.5 4.5 0 0 1 15.75 21H8.25A4.5 4.5 0 0 1 3.75 16.5c0-1.02.35-1.95.93-2.68A5.98 5.98 0 0 0 5.25 15Z" clip-rule="evenodd" /></svg>`,
  vehicle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zM18 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>`,
  assign: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" /></svg>`,
  camera: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" /><path fill-rule="evenodd" d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.152-.177.465-.067.87-.327 1.11-.71l.821-1.317A3.001 3.001 0 0 1 9.344 3.07Z" clip-rule="evenodd" /></svg>`,
  location: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a22.953 22.953 0 0 0 4.242-2.318C19.975 18.29 21.875 15.416 21.875 12 21.875 7.46 17.415 3 12.875 3S3.875 7.46 3.875 12c0 3.416 1.9 6.29 5.034 8.032.812.559 1.664 1.096 2.541 1.637l.07.04Z" clip-rule="evenodd" /><path d="M12.875 12a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>`,
  building: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M1.5 4.5a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5h-12a.75.75 0 0 1-.75-.75ZM1.5 8.25a.75.75 0 0 1 .75-.75h18a.75.75 0 0 1 0 1.5h-18a.75.75 0 0 1-.75-.75Zm.75 3a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5h-15Z" clip-rule="evenodd" /><path d="M3 15.75a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75v-3ZM8.25 16.5a.75.75 0 0 0-.75.75v.75a.75.75 0 0 0 1.5 0v-.75a.75.75 0 0 0-.75-.75Zm3.75.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 1.5 0v.75Zm3.75-.75a.75.75 0 0 0-.75.75v.75a.75.75 0 0 0 1.5 0v-.75a.75.75 0 0 0-.75-.75Z" /></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.06-1.06L11.25 12.56l-1.72-1.72a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l3.75-3.75Z" clip-rule="evenodd" /></svg>`,
  close: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 0 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clip-rule="evenodd" /></svg>`,
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon icon-sm"><path fill-rule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clip-rule="evenodd" /></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clip-rule="evenodd" /></svg>`,
  date: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon icon-history"><path fill-rule="evenodd" d="M5.25 2.25A.75.75 0 0 1 6 3v.75h12V3a.75.75 0 0 1 1.5 0v.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3-3H4.5a3 3 0 0 1-3-3V6.75a3 3 0 0 1 3-3V3a.75.75 0 0 1 .75-.75ZM4.5 6.75v11.25a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V6.75h-15Z" clip-rule="evenodd" /></svg>`,
  upload: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M10.5 3.75a.75.75 0 0 0-1.5 0v8.25a.75.75 0 0 0 1.5 0V3.75Z" clip-rule="evenodd" /><path d="M12.75 3a.75.75 0 0 0-1.5 0v8.25a.75.75 0 0 0 1.5 0V3Z" /><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM8.53 8.22a.75.75 0 0 0-1.06 1.06l4.5 4.5a.75.75 0 0 0 1.06 0l4.5-4.5a.75.75 0 0 0-1.06-1.06L12 12.19 8.53 8.22Z" clip-rule="evenodd" /></svg>`,
  status: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon icon-history"><path fill-rule="evenodd" d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903a.75.75 0 0 0 1.06-1.06l-2.5-2.5a.75.75 0 0 0-1.06 0l-2.5 2.5a.75.75 0 1 0 1.06 1.06l1.903-1.903A6 6 0 0 0 6 10.5a.75.75 0 0 1-1.245.659Z" clip-rule="evenodd" /><path fill-rule="evenodd" d="M19.245 13.941a7.5 7.5 0 0 1-12.548 3.364l-1.903-1.903a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l2.5-2.5a.75.75 0 1 0-1.06-1.06l-1.903 1.903A6 6 0 0 0 18 13.5a.75.75 0 0 1 1.245-.659Z" clip-rule="evenodd" /></svg>`,
  logout: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5A1.5 1.5 0 0 0 7.5 20.25h8.25a.75.75 0 0 0 0-1.5H7.5a.75.75 0 0 1-.75-.75V5.25a.75.75 0 0 1 .75-.75h8.25a.75.75 0 0 0 0-1.5H7.5ZM18.97 11.47a.75.75 0 0 0-1.06-1.06l-3.015 3.015-3.015-3.015a.75.75 0 1 0-1.06 1.06L14.39 15l-2.5 2.5a.75.75 0 1 0 1.06 1.06l3.015-3.015 3.015 3.015a.75.75 0 1 0 1.06-1.06L16.51 15l2.46-2.47Z" clip-rule="evenodd" /></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clip-rule="evenodd" /></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M10.5 6a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0ZM4.5 19.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v.5a.75.75 0 0 1-1.5 0v-.5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 6 19.5v.5a.75.75 0 0 1-1.5 0v-.5Z" /><path fill-rule="evenodd" d="M8.25 6a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM3 19.5a4.5 4.5 0 0 1 4.5-4.5h9a4.5 4.5 0 0 1 4.5 4.5v.5a.75.75 0 0 1-1.5 0v-.5a3 3 0 0 0-3-3h-9a3 3 0 0 0-3 3v.5a.75.75 0 0 1-1.5 0v-.5Z" clip-rule="evenodd" /></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon icon-sm"><path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" /><path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" /></svg>`,
  delete: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon icon-sm"><path fill-rule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.347-9Zm5.48.058a.75.75 0 1 0-1.499-.058l-.347 9a.75.75 0 0 0 1.5.058l.347-9Z" clip-rule="evenodd" /></svg>`,
  fuel: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path d="M14 10.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z" /><path fill-rule="evenodd" d="M3 3.75A.75.75 0 0 1 3.75 3h10.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 0 0 1.5h1.5a2.25 2.25 0 0 0 2.25-2.25V3.75a2.25 2.25 0 0 0-2.25-2.25H3.75A2.25 2.25 0 0 0 1.5 3.75v16.5A2.25 2.25 0 0 0 3.75 22.5h7.5a.75.75 0 0 0 0-1.5h-7.5a.75.75 0 0 1-.75-.75V3.75Zm15.28 6.53a.75.75 0 0 1 .22.53v4.94a2.25 2.25 0 0 1-2.25 2.25h-3a2.25 2.25 0 0 1-2.25-2.25V11.25a.75.75 0 0 1 1.5 0v3.97a.75.75 0 0 0 .75.75h3a.75.75 0 0 0 .75-.75v-4.19l-2.22-2.22a.75.75 0 0 1 0-1.06l3.5-3.5a.75.75 0 0 1 1.06 0l1.22 1.22Z" clip-rule="evenodd" /></svg>`,
  odometer: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="icon"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-.22 13.455a.75.75 0 0 0 1.06 0l4.25-4.25a.75.75 0 1 0-1.06-1.06L12 13.69l-1.97-1.97a.75.75 0 1 0-1.06 1.06l2.5 2.5Z" clip-rule="evenodd" /><path d="M12.966 6.31a.75.75 0 0 1-1.932 0C9.692 5.56 8.01 5.25 6.375 5.25a.75.75 0 0 0 0 1.5c1.293 0 2.63.26 3.9.743a.75.75 0 0 1 .692 0c1.27-.483 2.607-.743 3.9-.743a.75.75 0 0 0 0-1.5c-1.635 0-3.317.31-4.641 1.06Z" /></svg>`,
};

// --- DATA TYPES ---
interface Customer { id: number; phone: string; name: string; location: string; }
interface Driver { id: number; name: string; }
interface Vehicle { id: number; name: string; }
interface Delivery {
  id: number; customerId: number; driverId: number; vehicleId: number;
  status: 'assigned' | 'completed'; assignedAt: Date; completedAt?: Date;
  photo?: string; location?: GeolocationCoordinates; buildingStatus?: string;
  odometer?: number;
}
interface FuelEntry {
  id: number; driverId: number; vehicleId: number;
  litres: number; amount: number; photo: string; timestamp: Date; odometer: number;
}
type AppView = 'manager' | 'driver' | 'admin' | 'userManagement' | 'vehicles';
interface AppUser { username: string; role: AppView; id: number; password?: string; }

// --- DATA STORAGE & STATE ---
const STORAGE_KEYS = {
    CUSTOMERS: 'agdDeliveryApp_customers', DRIVERS: 'agdDeliveryApp_drivers', VEHICLES: 'agdDeliveryApp_vehicles',
    DELIVERIES: 'agdDeliveryApp_deliveries', CURRENT_USER: 'agdDeliveryApp_currentUser', USERS: 'agdDeliveryApp_users',
    FUEL_ENTRIES: 'agdDeliveryApp_fuelEntries',
};

let customers: Customer[] = []; let drivers: Driver[] = []; let vehicles: Vehicle[] = []; let deliveries: Delivery[] = []; let appUsers: AppUser[] = []; let fuelEntries: FuelEntry[] = [];

const state: {
    currentUser: AppUser | null; selectedAdminCustomer: Customer | null; selectedDriverDelivery: Delivery | null;
    adminSearchQuery: string; adminStatusFilter: string | null; adminActiveView: AppView;
    selectedAdminDriverId: number | null; editingUser: string | 'new' | null;
    fuelPhoto: string | null; selectedAdminVehicleId: number | null;
    driverActiveView: 'deliveries' | 'fuelForm' | 'completeDelivery';
} = {
    currentUser: null, selectedAdminCustomer: null, selectedDriverDelivery: null,
    adminSearchQuery: '', adminStatusFilter: null, adminActiveView: 'admin',
    selectedAdminDriverId: null, editingUser: null,
    fuelPhoto: null, selectedAdminVehicleId: null,
    driverActiveView: 'deliveries',
};

function saveState() {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
    localStorage.setItem(STORAGE_KEYS.DRIVERS, JSON.stringify(drivers));
    localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(vehicles));
    localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(deliveries));
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(appUsers));
    localStorage.setItem(STORAGE_KEYS.FUEL_ENTRIES, JSON.stringify(fuelEntries));
}

function loadState() {
    const storedCustomers = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
    customers = storedCustomers ? JSON.parse(storedCustomers) : [{ id: 1, phone: '+919876543210', name: 'Ravi Kumar', location: 'Bengaluru' }, { id: 2, phone: '+919988776655', name: 'Priya Sharma', location: 'Mumbai' }];
    const storedDrivers = localStorage.getItem(STORAGE_KEYS.DRIVERS);
    drivers = storedDrivers ? JSON.parse(storedDrivers) : [{ id: 1, name: 'Ramraj' }, { id: 2, name: 'Sathis' }, { id: 3, name: 'Muruga' }];
    const storedVehicles = localStorage.getItem(STORAGE_KEYS.VEHICLES);
    vehicles = storedVehicles ? JSON.parse(storedVehicles) : [
        { id: 1, name: 'Yodha TN19BU5139' }, { id: 2, name: 'Yodha TN19BU5116' }, { id: 3, name: 'Dost TN19W8895' }, { id: 4, name: 'Balero TN19W9374' }, { id: 5, name: 'Tipper TN18J2028' }, { id: 6, name: 'Tipper TN19BU7994' },
        { id: 7, name: 'Lorry TN21T2646' }, { id: 8, name: 'Eicher TN19Z1265' }, { id: 9, name: 'Nexon TN19BS5947' }, { id: 10, name: 'SCOOTY TN19U5842' }, { id: 11, name: 'Swift Dzire TN19Y6295' }, { id: 12, name: 'Crysta TN19AY3105' },
        { id: 13, name: 'Zoom TN19BU5193' }, { id: 14, name: 'ACE TN21AW6654' }, { id: 15, name: 'ACE TN21AZ2592' }, { id: 16, name: 'BIKE TN19Y4957' }, { id: 17, name: 'Tractor TN19V2383' },
    ];
    const storedDeliveries = localStorage.getItem(STORAGE_KEYS.DELIVERIES);
    const rawDeliveries = storedDeliveries ? JSON.parse(storedDeliveries) : [{ id: 1, customerId: 2, driverId: 1, vehicleId: 2, status: 'assigned', assignedAt: new Date().toISOString() }];
    deliveries = rawDeliveries.map((d: any) => ({ ...d, assignedAt: new Date(d.assignedAt), completedAt: d.completedAt ? new Date(d.completedAt) : undefined }));
    const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
    appUsers = storedUsers ? JSON.parse(storedUsers) : [
        { username: 'Sivaraman', role: 'manager', id: 0, password: 'Sivaraman' }, { username: 'Vengadesh', role: 'admin', id: 0, password: 'Vengadesh' },
        { username: 'Sudhagar', role: 'admin', id: 0, password: 'Sudhagar' }, { username: 'Ramraj', role: 'driver', id: 1, password: 'Ramraj' },
        { username: 'Sathis', role: 'driver', id: 2, password: 'Sathis' }, { username: 'Muruga', role: 'driver', id: 3, password: 'Muruga' },
    ];
    const storedFuelEntries = localStorage.getItem(STORAGE_KEYS.FUEL_ENTRIES);
    const rawFuelEntries = storedFuelEntries ? JSON.parse(storedFuelEntries) : [];
    fuelEntries = rawFuelEntries.map((f: any) => ({ ...f, timestamp: new Date(f.timestamp), odometer: f.odometer || 0 }));

    if (!storedCustomers || !storedDrivers || !storedVehicles || !storedDeliveries || !storedUsers) saveState();
}

// --- MAPPING ---
const BUILDING_STATUS_MAP: Record<string, string> = {
    'அடித்தளம்': 'Foundation',
    'செங்கல் வேலை': 'Brick Work',
    'கூரை வேலை': 'Roof Work',
    'சிமெண்ட் பூச்சு': 'Cement Plastering',
    'வெள்ளையடித்தல்': 'Whitewashing',
    'வர்ணம் பூசப்பட்டது': 'Painting',
    'புதுப்பித்தல் வேலை': 'Renovation Work',
    'முடிந்தது': 'Completed',
};

function getEnglishBuildingStatus(tamilStatus: string): string {
    return BUILDING_STATUS_MAP[tamilStatus] || tamilStatus;
}

// --- RENDER FUNCTIONS ---
const app = document.getElementById('app')!;

function render() {
    if (state.currentUser) renderAppLayout(); else renderLogin();
    // After DOM is updated, check form states to set initial button states
    setTimeout(() => {
        if (document.getElementById('assign-delivery-form')) checkAssignDeliveryForm();
        if (document.getElementById('complete-delivery-form')) checkDeliveryCompletionState();
        if (document.getElementById('fuel-form')) checkFuelFormValidity();
    }, 0);
}

function renderAppLayout() {
  const isAdmin = state.currentUser?.role === 'admin';
  app.className = '';
  const isManager = state.currentUser?.role === 'manager';
  
  const adminTabs = isAdmin ? `
    <nav class="view-tabs">
        <button class="view-tab-btn ${state.adminActiveView === 'admin' ? 'active' : ''}" data-action="switch-view" data-view="admin">${ICONS.admin} <span class="tab-text">Customers</span></button>
        <button class="view-tab-btn ${state.adminActiveView === 'vehicles' ? 'active' : ''}" data-action="switch-view" data-view="vehicles">${ICONS.vehicle} <span class="tab-text">Vehicles</span></button>
        <button class="view-tab-btn ${state.adminActiveView === 'manager' ? 'active' : ''}" data-action="switch-view" data-view="manager">${ICONS.manager} <span class="tab-text">Manager</span></button>
        <button class="view-tab-btn ${state.adminActiveView === 'driver' ? 'active' : ''}" data-action="switch-view" data-view="driver">${ICONS.driver} <span class="tab-text">Driver</span></button>
        <button class="view-tab-btn ${state.adminActiveView === 'userManagement' ? 'active' : ''}" data-action="switch-view" data-view="userManagement">${ICONS.users} <span class="tab-text">Users</span></button>
    </nav>
  ` : '';
  
  app.innerHTML = `
    <header class="top-bar">
      <div class="header-content">
        ${isManager && !isAdmin ? `<div class="header-greeting"><h1>Hi, ${state.currentUser!.username}</h1><p>Manage and assign deliveries.</p></div>` : `<h1 class="view-title-header">AGD Delivery</h1>`}
        <div class="header-user-info"><button data-action="logout" class="btn-logout">${ICONS.logout}<span>Logout</span></button></div>
      </div>
    </header>
    ${adminTabs}
    <main id="view-container" class="view-container"></main>
  `;
  renderCurrentView();
}

function renderCurrentView() {
    const container = document.getElementById('view-container')!;
    if (!state.currentUser) return;
    const view = state.currentUser.role === 'admin' ? state.adminActiveView : state.currentUser.role;
    switch (view) {
        case 'manager': renderManagerView(container); break;
        case 'driver': renderDriverView(container); break;
        case 'admin': renderAdminView(container); break;
        case 'vehicles': renderVehicleHistoryView(container); break;
        case 'userManagement': renderUserManagementView(container); break;
    }
}

// --- LOGIN ---
function renderLogin() {
    app.className = 'login-view-wrapper';
    app.innerHTML = `
        <div class="login-container">
            <div class="login-box">
                <div class="login-brand-name">AGD Traders</div>
                <h1>Welcome<br>Back</h1>
                <form data-action="login">
                    <div class="form-group">
                        <select id="username" name="username" required>
                            <option value="" disabled selected>Select your name</option>
                            ${appUsers.map(u => `<option value="${u.username}">${u.username}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <input type="password" id="password" name="password" placeholder="Password" required>
                    </div>
                    <p id="login-error" class="login-error"></p>
                    <button type="submit" class="btn btn-primary btn-full">Log In</button>
                </form>
            </div>
        </div>
    `;
}

// --- MANAGER VIEW ---
function renderManagerView(container: HTMLElement) {
    container.innerHTML = `
        <div class="content-wrapper">
            <h2 class="view-title">Assign Delivery</h2>
            <div class="form-panel">
                <form data-action="assign-delivery" id="assign-delivery-form" class="form-grid">
                    <div class="form-group form-group-span-all">
                        <label for="phone-number">${ICONS.phone} Customer Mobile Number</label>
                        <div class="phone-input-group">
                            <span class="phone-prefix">+91</span>
                            <input type="tel" id="phone-number" name="phoneNumber" placeholder="9876543210" pattern="[0-9]{10}" maxlength="10" required data-action="check-customer">
                        </div>
                        <p class="form-error-message" id="phone-number-error"></p>
                    </div>
                    <div id="customer-info-container" class="customer-info-container">
                        <div id="customer-info" class="customer-info"></div>
                        <div id="last-delivery-info" class="last-delivery-info"></div>
                    </div>
                    <div class="form-group">
                        <label for="customer-name">${ICONS.user} Customer Name</label>
                        <input type="text" id="customer-name" name="customerName" placeholder="Enter name for new customer" required disabled>
                        <p class="form-error-message" id="customer-name-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="vehicle">${ICONS.vehicle} Select Vehicle</label>
                        <select id="vehicle" name="vehicle" required>
                            <option value="" disabled selected>Choose a vehicle</option>
                            ${vehicles.map(v => `<option value="${v.id}">${v.name}</option>`).join('')}
                        </select>
                        <p class="form-error-message" id="vehicle-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="driver">${ICONS.driver} Select Driver</label>
                        <select id="driver" name="driver" required>
                            <option value="" disabled selected>Choose a driver</option>
                            ${drivers.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
                        </select>
                        <p class="form-error-message" id="driver-error"></p>
                    </div>
                    <button type="submit" id="assign-delivery-btn" class="btn btn-primary form-full-width-button" disabled>${ICONS.assign} Assign Delivery</button>
                </form>
            </div>
        </div>
    `;
}

// --- DRIVER VIEW ---
function renderDriverView(container: HTMLElement) {
    if (!state.currentUser) return;
    const isAdminViewing = state.currentUser.role === 'admin';
    if (isAdminViewing && !state.selectedAdminDriverId) {
        container.innerHTML = `<div class="content-wrapper"><h2 class="view-title">Select Driver</h2><div class="driver-selection-list">${drivers.map(d => `<div class="driver-list-item" data-action="select-admin-driver" data-driver-id="${d.id}"><strong>${d.name}</strong>${ICONS.arrowRight}</div>`).join('')}</div></div>`;
        return;
    }

    if (!isAdminViewing) {
        if (state.driverActiveView === 'fuelForm') {
            renderFuelEntryForm(container);
            return;
        }
        if (state.driverActiveView === 'completeDelivery') {
            renderCompleteDeliveryForm(container);
            return;
        }
    }
    
    const driverId = isAdminViewing ? state.selectedAdminDriverId : state.currentUser.id;
    const assignedDeliveries = deliveries.filter(d => d.driverId === driverId && d.status === 'assigned');
    const driverName = drivers.find(d => d.id === driverId)?.name;

    container.innerHTML = `
        <div class="content-wrapper">
             <div class="view-title-container">
                <h2 class="view-title">${isAdminViewing ? `Deliveries for ${driverName}` : 'Ongoing Deliveries'}</h2>
                ${!isAdminViewing ? `<button class="btn btn-secondary" data-action="show-fuel-form">${ICONS.fuel} Add Fuel Entry</button>` : ''}
            </div>
            ${assignedDeliveries.length === 0 ? '<p class="empty-state">No deliveries assigned.</p>' : `<div class="timeline">${assignedDeliveries.map(delivery => {
                const customer = customers.find(c => c.id === delivery.customerId)!;
                return `<div class="timeline-item" ${!isAdminViewing ? `data-action="open-delivery" data-delivery-id="${delivery.id}"` : ''}><div class="timeline-meta"><span class="timeline-time">${delivery.assignedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}</span></div><div class="timeline-marker"></div><div class="timeline-content"><div class="card"><div class="card-header"><h3>${customer.name}</h3></div><p class="card-sub-info">${ICONS.phone} ${customer.phone}</p><p class="card-sub-info">${ICONS.location} ${customer.location}</p>${isAdminViewing ? '' : `<div class="card-footer"><span>Complete Delivery</span>${ICONS.arrowRight}</div>`}</div></div></div>`
            }).join('')}</div>`}
        </div>
    `;
}

function renderCompleteDeliveryForm(container: HTMLElement) {
    if (!state.selectedDriverDelivery) {
        state.driverActiveView = 'deliveries';
        render();
        return;
    }
    const delivery = state.selectedDriverDelivery;
    const customer = customers.find(c => c.id === delivery.customerId)!;

    container.innerHTML = `
        <div class="content-wrapper">
            <div class="detail-view-header">
                <h2>${ICONS.assign} Delivery for ${customer.name}</h2>
                <button class="btn btn-secondary" data-action="show-delivery-list">${ICONS.arrowLeft} Back to Deliveries</button>
            </div>
            <div class="form-panel">
                <form id="complete-delivery-form" data-action="complete-delivery" class="form-grid">
                    <div class="form-group form-group-span-all">
                        <h4>Customer Details</h4>
                        <p class="card-sub-info">${ICONS.phone} ${customer.phone}</p>
                        <p class="card-sub-info">${ICONS.location} ${customer.location}</p>
                    </div>
                    <div class="form-group">
                        <label for="odometer-reading">${ICONS.odometer} Odometer Reading (km)</label>
                        <input type="number" id="odometer-reading" name="odometer" placeholder="e.g., 55400" required>
                        <p class="form-error-message" id="odometer-reading-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="building-status">${ICONS.building} கட்டிட நிலை</label>
                        <select id="building-status" name="buildingStatus" required>
                            <option value="" disabled selected>நிலையைத் தேர்ந்தெடுக்கவும்...</option>
                            <option value="அடித்தளம்">அடித்தளம்</option>
                            <option value="செங்கல் வேலை">செங்கல் வேலை</option>
                            <option value="கூரை வேலை">கூரை வேலை</option>
                            <option value="சிமெண்ட் பூச்சு">சிமெண்ட் பூச்சு</option>
                            <option value="வெள்ளையடித்தல்">வெள்ளையடித்தல்</option>
                            <option value="வர்ணம் பூசப்பட்டது">வர்ணம் பூசப்பட்டது</option>
                            <option value="புதுப்பித்தல் வேலை">புதுப்பித்தல் வேலை</option>
                            <option value="முடிந்தது">முடிந்தது</option>
                        </select>
                        <p class="form-error-message" id="building-status-error"></p>
                    </div>
                    <div class="form-group form-group-span-all">
                        <input type="file" accept="image/*" capture="environment" id="photo-capture" style="display:none">
                        <button type="button" id="photo-button" class="btn btn-secondary" data-action="click-input" data-input-id="photo-capture">${ICONS.camera} Take Photo</button>
                        <img id="photo-preview" class="photo-preview" style="display:none;" />
                        <p class="form-error-message" id="photo-capture-error"></p>
                    </div>
                    <div class="form-group form-group-span-all">
                        <button type="button" id="get-location-btn" class="btn btn-secondary" data-action="get-location">${ICONS.location} Get Current Location</button>
                        <p id="location-info" class="location-info-text"></p>
                        <p class="form-error-message" id="get-location-btn-error"></p>
                    </div>
                    <button type="submit" id="complete-delivery-btn" class="btn btn-primary form-full-width-button" disabled>${ICONS.check} Mark as Delivered</button>
                </form>
            </div>
        </div>
    `;
}

function renderFuelEntryForm(container: HTMLElement) {
    container.innerHTML = `
        <div class="content-wrapper">
            <div class="detail-view-header">
                <h2>${ICONS.fuel} Add Fuel Entry</h2>
                <button class="btn btn-secondary" data-action="show-delivery-list">${ICONS.arrowLeft} Back to Deliveries</button>
            </div>
            <div class="form-panel">
                <form id="fuel-form" data-action="save-fuel-entry" class="form-grid">
                    <div class="form-group">
                        <label for="fuel-vehicle">${ICONS.vehicle} Select Vehicle</label>
                        <select id="fuel-vehicle" name="vehicleId" required>
                            <option value="" disabled selected>Choose a vehicle</option>
                            ${vehicles.map(v => `<option value="${v.id}">${v.name}</option>`).join('')}
                        </select>
                        <p class="form-error-message" id="fuel-vehicle-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="fuel-odometer">${ICONS.odometer} Odometer Reading (km)</label>
                        <input type="number" id="fuel-odometer" name="odometer" placeholder="e.g., 55400" required>
                        <p class="form-error-message" id="fuel-odometer-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="fuel-litres">Litres Purchased</label>
                        <input type="number" id="fuel-litres" name="litres" placeholder="e.g., 20.5" step="0.01" required>
                        <p class="form-error-message" id="fuel-litres-error"></p>
                    </div>
                    <div class="form-group">
                        <label for="fuel-amount">Total Amount (₹)</label>
                        <input type="number" id="fuel-amount" name="amount" placeholder="e.g., 2000" step="0.01" required>
                        <p class="form-error-message" id="fuel-amount-error"></p>
                    </div>
                    <div class="form-group form-group-span-all">
                        <input type="file" accept="image/*" capture="environment" id="fuel-photo-capture" style="display:none">
                        <button type="button" id="fuel-photo-button" class="btn btn-secondary" data-action="click-input" data-input-id="fuel-photo-capture">${ICONS.camera} Capture Bill Photo</button>
                        <img id="fuel-photo-preview" class="photo-preview" style="display:none;" />
                        <p class="form-error-message" id="fuel-photo-capture-error"></p>
                    </div>
                    <button type="submit" id="save-fuel-entry-btn" class="btn btn-primary form-full-width-button" disabled>${ICONS.check} Save Entry</button>
                </form>
            </div>
        </div>
    `;
}

// --- ADMIN VIEW ---
function renderAdminView(container: HTMLElement) {
    const customerLatestStatus = new Map<number, string>();
    customers.forEach(c => {
        const lastDelivery = deliveries.filter(d => d.customerId === c.id && d.buildingStatus).sort((a, b) => (b.completedAt || b.assignedAt).getTime() - (a.completedAt || a.assignedAt).getTime())[0];
        if (lastDelivery) customerLatestStatus.set(c.id, lastDelivery.buildingStatus!);
    });
    const statusCounts: Record<string, number> = {};
    customerLatestStatus.forEach(status => { statusCounts[status] = (statusCounts[status] || 0) + 1; });
    const sortedStatuses = Object.entries(statusCounts).sort((a, b) => b[1] - a[1]);

    const filteredCustomers = customers.filter(c => 
        (!state.adminStatusFilter || customerLatestStatus.get(c.id) === state.adminStatusFilter) &&
        (!state.adminSearchQuery || c.name.toLowerCase().includes(state.adminSearchQuery) || c.phone.includes(state.adminSearchQuery))
    );

    container.innerHTML = `
        <h2 class="view-title">Customer Overview</h2>
        <div class="admin-layout">
            <div class="customer-list-panel">
                 <div class="search-container">${ICONS.search}<input type="search" id="customer-search" placeholder="Search by name or phone..." value="${state.adminSearchQuery}" data-action="admin-search"></div>
                <div class="status-filters">
                    <button class="status-chip ${state.adminStatusFilter === null ? 'selected' : ''}" data-action="filter-status" data-status-filter="all">All <span>${customers.length}</span></button>
                    ${sortedStatuses.map(([st, count]) => `<button class="status-chip ${state.adminStatusFilter === st ? 'selected' : ''}" data-action="filter-status" data-status-filter="${st}">${getEnglishBuildingStatus(st)} <span>${count}</span></button>`).join('')}
                </div>
                <div class="customer-list">
                    ${filteredCustomers.length > 0 ? filteredCustomers.map(c => `<div class="customer-list-item ${state.selectedAdminCustomer?.id === c.id ? 'selected' : ''}" data-action="select-customer" data-customer-id="${c.id}"><div class="customer-list-info"><strong>${c.name}</strong><p>${c.phone}</p></div>${ICONS.arrowRight}</div>`).join('') : '<p class="empty-state-small">No customers found.</p>'}
                </div>
            </div>
            <div class="history-view">${renderCustomerHistory()}</div>
        </div>`;
}

function renderCustomerHistory(): string {
    if (!state.selectedAdminCustomer) return '<p class="empty-state">Select a customer to view their delivery history.</p>';
    const customerDeliveries = deliveries.filter(d => d.customerId === state.selectedAdminCustomer!.id).sort((a, b) => (b.completedAt || b.assignedAt).getTime() - (a.completedAt || a.assignedAt).getTime());
    if (customerDeliveries.length === 0) return `<p class="empty-state">No delivery history for ${state.selectedAdminCustomer.name}.</p>`;

    return customerDeliveries.map(d => {
        const driver = drivers.find(dr => dr.id === d.driverId);
        const vehicle = vehicles.find(v => v.id === d.vehicleId)!;
        return `<div class="history-item"><div class="history-item-header"><h4>Delivery on ${d.assignedAt.toLocaleDateString()}</h4><span class="status status-${d.status}">${d.status}</span></div><div class="history-item-details"><p>${ICONS.date} <strong>Assigned:</strong> ${d.assignedAt.toLocaleString()}</p><p>${ICONS.driver} <strong>Driver:</strong> ${driver?.name || 'N/A'}</p><p>${ICONS.vehicle} <strong>Vehicle:</strong> ${vehicle.name}</p>${d.completedAt ? `<p>${ICONS.check} <strong>Completed:</strong> ${d.completedAt.toLocaleString()}</p>` : ''}${d.buildingStatus ? `<p>${ICONS.building} <strong>Building Status:</strong> ${getEnglishBuildingStatus(d.buildingStatus)}</p>` : ''}${d.odometer ? `<p>${ICONS.odometer} <strong>Odometer:</strong> ${d.odometer} km</p>` : ''}</div>${d.photo ? `<div class="history-photo-container"><img src="${d.photo}" alt="Delivery photo"></div>` : ''}</div>`;
    }).join('');
}

function renderVehicleHistoryView(container: HTMLElement) {
    if (state.selectedAdminVehicleId) {
        const vehicle = vehicles.find(v => v.id === state.selectedAdminVehicleId);
        container.innerHTML = `
            <div class="content-wrapper">
                <div class="detail-view-header">
                    <h2>${vehicle?.name || 'Vehicle History'}</h2>
                    <button class="btn btn-secondary" data-action="back-to-vehicle-list">${ICONS.arrowLeft} Back to List</button>
                </div>
                <div class="history-list-container">${renderVehicleDetailHistory()}</div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="content-wrapper">
                <h2 class="view-title">All Vehicles</h2>
                <div class="user-grid">
                    ${vehicles.map(v => `
                        <div class="vehicle-card" data-action="select-vehicle-history" data-vehicle-id="${v.id}">
                            <div class="vehicle-card-icon">${ICONS.vehicle}</div>
                            <div class="vehicle-card-info">
                                <strong>${v.name}</strong>
                            </div>
                            <div class="vehicle-card-action">${ICONS.arrowRight}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

function renderVehicleDetailHistory(): string {
    if (!state.selectedAdminVehicleId) return '<p class="empty-state">Select a vehicle to view its history.</p>';
    
    const vehicleDeliveries = deliveries
        .filter(d => d.vehicleId === state.selectedAdminVehicleId)
        .map(d => ({ ...d, type: 'delivery' as const, date: d.completedAt || d.assignedAt }));

    const vehicleFuelEntries = fuelEntries
        .filter(f => f.vehicleId === state.selectedAdminVehicleId)
        .map(f => ({ ...f, type: 'fuel' as const, date: f.timestamp }));

    const history = [...vehicleDeliveries, ...vehicleFuelEntries]
        .sort((a, b) => b.date.getTime() - a.date.getTime());

    const vehicleName = vehicles.find(v => v.id === state.selectedAdminVehicleId)?.name;
    if (history.length === 0) {
         return `<p class="empty-state">No history found for ${vehicleName}.</p>`;
    }
    
    return history.map(item => {
        if (item.type === 'delivery') {
            const customer = customers.find(c => c.id === item.customerId);
            const driver = drivers.find(d => d.id === item.driverId);
            return `<div class="history-item"><div class="history-item-header"><h4>${ICONS.assign} Delivery to ${customer?.name || 'N/A'}</h4><span class="status status-${item.status}">${item.status}</span></div><div class="history-item-details"><p>${ICONS.date} <strong>Date:</strong> ${item.date.toLocaleString()}</p><p>${ICONS.driver} <strong>Driver:</strong> ${driver?.name || 'N/A'}</p><p>${ICONS.location} <strong>Destination:</strong> ${customer?.location || 'N/A'}</p>${item.buildingStatus ? `<p>${ICONS.building} <strong>Building Status:</strong> ${getEnglishBuildingStatus(item.buildingStatus)}</p>` : ''}${item.odometer ? `<p>${ICONS.odometer} <strong>Odometer:</strong> ${item.odometer} km</p>` : ''}</div></div>`;
        } else { // fuel
            const driver = drivers.find(d => d.id === item.driverId);
            return `<div class="history-item"><div class="history-item-header"><h4>${ICONS.fuel} Fuel Refill</h4><span>${item.date.toLocaleDateString()}</span></div><div class="history-item-details"><p>${ICONS.date} <strong>Time:</strong> ${item.date.toLocaleTimeString()}</p><p>${ICONS.driver} <strong>Driver:</strong> ${driver?.name || 'N/A'}</p><p><strong>Litres:</strong> ${item.litres} L</p><p><strong>Amount:</strong> ₹${item.amount.toFixed(2)}</p><p>${ICONS.odometer} <strong>Odometer:</strong> ${item.odometer} km</p></div>${item.photo ? `<div class="history-photo-container"><img src="${item.photo}" alt="Fuel bill"></div>` : ''}</div>`;
        }
    }).join('');
}


// --- USER MANAGEMENT VIEW ---
function renderUserManagementView(container: HTMLElement) {
    container.innerHTML = `
        <div class="content-wrapper">
            <div class="user-list-container">
                <div class="user-list-header"><h3>${ICONS.users} All Users</h3><button data-action="add-user" class="btn btn-primary" ${!!state.editingUser ? 'disabled' : ''}>${ICONS.user} Add New User</button></div>
                <div class="user-grid ${state.editingUser ? 'is-editing' : ''}">${appUsers.map(user => state.editingUser === user.username ? renderUserEditCard(user) : renderUserDisplayCard(user)).join('')}</div>
            </div>
        </div>
        ${state.editingUser === 'new' ? renderUserModal() : ''}
    `;
}

function renderUserDisplayCard(user: AppUser): string {
    return `
      <div class="user-card role-${user.role.toLowerCase()}">
          <div class="user-card-icon">${ICONS[user.role.toLowerCase() as keyof typeof ICONS] || ICONS.user}</div>
          <div class="user-card-info"><strong>${user.username}</strong><span>${user.role}</span></div>
          <div class="user-card-actions">
              <button class="btn-icon" data-action="edit-user" data-username="${user.username}">${ICONS.edit}</button>
              <button class="btn-icon" data-action="delete-user" data-username="${user.username}" ${user.username === state.currentUser?.username ? 'disabled' : ''}>${ICONS.delete}</button>
          </div>
      </div>`;
}

function renderUserEditCard(user: AppUser): string {
    const ROLES: AppView[] = ['admin', 'manager', 'driver'];
    return `
    <div class="user-card role-${user.role.toLowerCase()} editing">
        <form data-action="save-user-edit" data-original-username="${user.username}">
            <h4>Edit User</h4>
            <div class="form-group"><label>Username</label><input type="text" name="username" value="${user.username}" required></div>
            <div class="form-group"><label>Password</label><input type="password" name="password" placeholder="Leave blank to keep same"></div>
            <div class="form-group"><label>Role</label><div class="role-selection compact">${ROLES.map(role => `<label class="role-option"><input type="radio" name="role" value="${role}" ${user.role === role ? 'checked' : ''}><div class="role-option-display" data-role="${role.toLowerCase()}"><div class="role-option-check">${ICONS.check}</div>${ICONS[role as keyof typeof ICONS]}<span>${role}</span></div></label>`).join('')}</div></div>
            <div class="user-edit-actions"><button type="button" class="btn btn-secondary" data-action="cancel-edit-user">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
        </form>
    </div>`;
}

function renderUserModal(): string {
    const ROLES: AppView[] = ['admin', 'manager', 'driver'];
    return `
    <div class="modal-overlay active" data-action="close-modal-overlay">
        <div class="modal-content modal-centered">
            <button class="modal-close-btn" data-action="close-user-modal">${ICONS.close}</button>
            <div class="modal-header">${ICONS.users}<h2>Add New User</h2></div>
            <form data-action="save-new-user" class="form-grid" style="box-shadow: none; padding: 0;">
                <div class="form-group"><label for="user-username">Username</label><input type="text" id="user-username" name="username" required></div>
                <div class="form-group"><label for="user-password">Password</label><input type="password" id="user-password" name="password" required></div>
                <div class="form-group"><label>Role</label><div class="role-selection">${ROLES.map(role => `<label class="role-option"><input type="radio" name="role" value="${role}" ${role === 'manager' ? 'checked' : ''}><div class="role-option-display">${ICONS[role as keyof typeof ICONS]}<span>${role}</span></div></label>`).join('')}</div></div>
                <div class="modal-form-actions"><button type="button" class="btn btn-secondary" data-action="close-user-modal">Cancel</button><button type="submit" class="btn btn-primary">Save User</button></div>
            </form>
        </div>
    </div>`;
}

// --- EVENT HANDLERS ---
function handleLogout() {
    state.currentUser = null; state.adminActiveView = 'admin'; state.selectedAdminDriverId = null;
    sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    render();
}

function handleLogin(form: HTMLFormElement) {
    const username = (form.elements.namedItem('username') as HTMLSelectElement).value;
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    const user = appUsers.find(u => u.username === username);
    const errorEl = document.getElementById('login-error')!;

    if (user && password === (user.password || user.username)) {
        errorEl.textContent = '';
        state.currentUser = user;
        if (user.role === 'admin') state.adminActiveView = 'admin';
        sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        render();
    } else {
        errorEl.textContent = 'Invalid username or password.';
    }
}

function handleViewSwitch(view: AppView) {
    if (state.adminActiveView !== view) {
        state.adminActiveView = view;
        state.selectedAdminDriverId = null; state.selectedAdminCustomer = null;
        state.selectedAdminVehicleId = null;
        render();
    }
}

function handleAssignDelivery(form: HTMLFormElement) {
    const phoneNumber = (form.elements.namedItem('phoneNumber') as HTMLInputElement).value;
    const customerName = (form.elements.namedItem('customerName') as HTMLInputElement).value;
    const vehicleId = parseInt((form.elements.namedItem('vehicle') as HTMLSelectElement).value);
    const driverId = parseInt((form.elements.namedItem('driver') as HTMLSelectElement).value);

    if (phoneNumber.length !== 10) return alert('Please enter a valid 10-digit mobile number.');

    const fullPhone = `+91${phoneNumber}`;
    let customer = customers.find(c => c.phone === fullPhone);
    if (!customer) {
        if (!customerName) return alert('Please enter a name for the new customer.');
        customer = { id: (Math.max(...customers.map(c => c.id), 0) + 1), phone: fullPhone, name: customerName, location: 'New' };
        customers.push(customer);
    }

    deliveries.push({ id: (Math.max(...deliveries.map(d => d.id), 0) + 1), customerId: customer.id, driverId, vehicleId, status: 'assigned', assignedAt: new Date() });
    saveState();
    alert(`Delivery assigned to ${drivers.find(d => d.id === driverId)?.name}!`);

    // Explicitly clear the form for immediate user feedback
    form.reset();
    const nameInput = document.getElementById('customer-name') as HTMLInputElement;
    const infoContainer = document.getElementById('customer-info-container')!;
    if(nameInput) nameInput.disabled = true;
    if(infoContainer) infoContainer.style.display = 'none';
    checkAssignDeliveryForm(); // Re-validate to disable the button
}

function handleCompleteDelivery(form: HTMLFormElement) {
    const submitBtn = document.getElementById('complete-delivery-btn') as HTMLButtonElement;
    if (submitBtn && submitBtn.disabled) return; // Prevent double-submission

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `${ICONS.status} Saving...`;
    }

    if (!state.selectedDriverDelivery) {
        if (submitBtn) { // Re-enable if something is wrong
             submitBtn.disabled = false;
             submitBtn.innerHTML = `${ICONS.check} Mark as Delivered`;
        }
        return;
    }

    const formData = new FormData(form);
    const odometerValue = formData.get('odometer') as string;
    const buildingStatusValue = formData.get('buildingStatus') as string;

    if (!state.selectedDriverDelivery.photo || !state.selectedDriverDelivery.location || !odometerValue || !buildingStatusValue) {
        alert('Please complete all fields before submitting.');
        if (submitBtn) { // Re-enable on validation failure
            submitBtn.disabled = false;
            submitBtn.innerHTML = `${ICONS.check} Mark as Delivered`;
        }
        return;
    }

    state.selectedDriverDelivery.status = 'completed';
    state.selectedDriverDelivery.completedAt = new Date();
    state.selectedDriverDelivery.buildingStatus = buildingStatusValue;
    state.selectedDriverDelivery.odometer = parseInt(odometerValue, 10);
    saveState();
    
    alert('Delivery marked as complete!');

    navigateToDriverDeliveries();
}

function navigateToDriverDeliveries() {
    state.driverActiveView = 'deliveries';
    state.selectedDriverDelivery = null;
    state.fuelPhoto = null;
    render();
}

function handleSaveFuelEntry(form: HTMLFormElement) {
    const submitBtn = document.getElementById('save-fuel-entry-btn') as HTMLButtonElement;
    if (submitBtn && submitBtn.disabled) return; // Prevent double-submission
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `${ICONS.status} Saving...`;
    }

    if (!state.currentUser) {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = `${ICONS.check} Save Entry`; }
        return;
    }

    const formData = new FormData(form);
    const vehicleId = parseInt(formData.get('vehicleId') as string);
    const litres = parseFloat(formData.get('litres') as string);
    const amount = parseFloat(formData.get('amount') as string);
    const odometer = parseInt(formData.get('odometer') as string);
    const photo = state.fuelPhoto;

    if (!vehicleId || !litres || !amount || !photo || !odometer) {
        alert('Please fill all fields and capture a photo of the bill.');
        if (submitBtn) { // Re-enable on validation failure
            submitBtn.disabled = false;
            submitBtn.innerHTML = `${ICONS.check} Save Entry`;
        }
        return;
    }

    const newEntry: FuelEntry = {
        id: (Math.max(...fuelEntries.map(f => f.id), 0) + 1),
        driverId: state.currentUser.id,
        vehicleId,
        litres,
        amount,
        photo,
        timestamp: new Date(),
        odometer,
    };

    fuelEntries.push(newEntry);
    saveState();
    alert('Fuel entry saved successfully!');
    
    navigateToDriverDeliveries();
}

function handleSaveUser(isNew: boolean, form: HTMLFormElement) {
    const formData = new FormData(form);
    const username = (formData.get('username') as string).trim();
    const password = formData.get('password') as string;
    const role = formData.get('role') as AppView;
    const originalUsername = form.dataset.originalUsername || '';

    if (!username) return alert('Username cannot be empty.');
    if (username.toLowerCase() !== originalUsername.toLowerCase() && appUsers.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        return alert('This username is already taken.');
    }
    
    if (isNew) {
        const newUser: AppUser = { username, role, id: 0, password: password || username };
        if (role === 'driver') {
            const newDriverId = (Math.max(...drivers.map(d => d.id), 0) + 1);
            newUser.id = newDriverId;
            drivers.push({ id: newDriverId, name: username });
        }
        appUsers.push(newUser);
    } else {
        const userToUpdate = appUsers.find(u => u.username === originalUsername);
        if (!userToUpdate) return;
        const oldRole = userToUpdate.role;
        userToUpdate.username = username;
        if (password) userToUpdate.password = password;

        if (oldRole !== role) {
            userToUpdate.role = role;
            if (oldRole === 'driver') { // Was driver, now is not
                drivers = drivers.filter(d => d.id !== userToUpdate.id);
                userToUpdate.id = 0;
            }
            if (role === 'driver') { // Was not driver, now is
                const newDriverId = (Math.max(...drivers.map(d => d.id), 0) + 1);
                userToUpdate.id = newDriverId;
                drivers.push({ id: newDriverId, name: username });
            }
        } else if (role === 'driver' && username !== originalUsername) { // Is driver, name changed
            const driverToUpdate = drivers.find(d => d.id === userToUpdate.id);
            if (driverToUpdate) driverToUpdate.name = username;
        }
    }
    saveState();
    state.editingUser = null;
    render();
}

// --- FORM VALIDATION ---
/**
 * Toggles the visibility of an error message for a form field.
 * @param elementId The ID of the form element (input, select, button).
 * @param isValid Whether the element's value is valid.
 * @param message The error message to display if invalid.
 * @returns {boolean} The value of isValid.
 */
function toggleValidationError(elementId: string, isValid: boolean, message: string): boolean {
    const element = document.getElementById(elementId) as HTMLElement | null;
    const errorElement = document.getElementById(`${elementId}-error`) as HTMLElement | null;

    if (!errorElement) {
        console.warn(`Error element not found for ${elementId}-error`);
        return isValid;
    }

    if (isValid) {
        errorElement.textContent = '';
        errorElement.classList.remove('visible');
        element?.classList.remove('invalid');
    } else {
        errorElement.textContent = message;
        errorElement.classList.add('visible');
        // Only add 'invalid' class to inputs and selects, not buttons
        if (element && (element.tagName === 'INPUT' || element.tagName === 'SELECT')) {
            element.classList.add('invalid');
        }
    }
    return isValid;
}

function checkAssignDeliveryForm() {
    const form = document.getElementById('assign-delivery-form') as HTMLFormElement;
    if (!form) return;
    
    const phoneInput = form.elements.namedItem('phoneNumber') as HTMLInputElement;
    const nameInput = form.elements.namedItem('customerName') as HTMLInputElement;
    const vehicleSelect = form.elements.namedItem('vehicle') as HTMLSelectElement;
    const driverSelect = form.elements.namedItem('driver') as HTMLSelectElement;
    const submitBtn = document.getElementById('assign-delivery-btn') as HTMLButtonElement;
    if (!submitBtn) return;

    const isPhoneValid = toggleValidationError('phone-number', phoneInput.value.length === 10, 'Please enter a 10-digit mobile number.');
    const isNameValid = toggleValidationError('customer-name', !nameInput.disabled ? nameInput.value.trim() !== '' : true, 'Customer name is required for new customers.');
    const isVehicleValid = toggleValidationError('vehicle', vehicleSelect.value !== '', 'Please select a vehicle.');
    const isDriverValid = toggleValidationError('driver', driverSelect.value !== '', 'Please select a driver.');
    
    const isFormValid = isPhoneValid && isNameValid && isVehicleValid && isDriverValid;
    submitBtn.disabled = !isFormValid;
}

function checkDeliveryCompletionState() {
    if (!state.selectedDriverDelivery || !document.getElementById('complete-delivery-form')) return;
    
    const odometerInput = document.getElementById('odometer-reading') as HTMLInputElement;
    const buildingStatusSelect = document.getElementById('building-status') as HTMLSelectElement;
    const completeBtn = document.getElementById('complete-delivery-btn') as HTMLButtonElement;
    
    if (!odometerInput || !buildingStatusSelect || !completeBtn) return;
    
    const isPhotoTaken = toggleValidationError('photo-capture', !!state.selectedDriverDelivery.photo, 'A photo of the delivery site is required.');
    const isLocationCaptured = toggleValidationError('get-location-btn', !!state.selectedDriverDelivery.location, 'Current location must be captured.');
    const isOdometerEntered = toggleValidationError('odometer-reading', odometerInput.value.trim() !== '' && !isNaN(Number(odometerInput.value)), 'Please enter a valid odometer reading.');
    const isBuildingStatusSelected = toggleValidationError('building-status', buildingStatusSelect.value !== '', 'Please select the current building status.');
    
    const isFormValid = isPhotoTaken && isLocationCaptured && isOdometerEntered && isBuildingStatusSelected;
    completeBtn.disabled = !isFormValid;
}

function checkFuelFormValidity() {
    const form = document.getElementById('fuel-form') as HTMLFormElement;
    if (!form) return;
    
    const vehicleSelect = form.elements.namedItem('vehicleId') as HTMLSelectElement;
    const odometerInput = form.elements.namedItem('odometer') as HTMLInputElement;
    const litresInput = form.elements.namedItem('litres') as HTMLInputElement;
    const amountInput = form.elements.namedItem('amount') as HTMLInputElement;
    const submitBtn = document.getElementById('save-fuel-entry-btn') as HTMLButtonElement;

    if (!submitBtn) return;

    const isPhotoTaken = toggleValidationError('fuel-photo-capture', !!state.fuelPhoto, 'A photo of the fuel bill is required.');
    const isVehicleValid = toggleValidationError('fuel-vehicle', vehicleSelect.value !== '', 'Please select a vehicle.');
    const isOdometerValid = toggleValidationError('fuel-odometer', odometerInput.value.trim() !== '' && !isNaN(Number(odometerInput.value)), 'Please enter a valid odometer reading.');
    const isLitresValid = toggleValidationError('fuel-litres', litresInput.value.trim() !== '' && !isNaN(Number(litresInput.value)), 'Please enter a valid number for litres.');
    const isAmountValid = toggleValidationError('fuel-amount', amountInput.value.trim() !== '' && !isNaN(Number(amountInput.value)), 'Please enter a valid amount.');

    const isFormValid = isPhotoTaken && isVehicleValid && isOdometerValid && isLitresValid && isAmountValid;
    submitBtn.disabled = !isFormValid;
}


// --- GLOBAL EVENT LISTENER ---
function handleAppEvent(e: Event) {
    const target = e.target as HTMLElement;
    
    // Form submissions
    if (e.type === 'submit') {
        e.preventDefault();
        const form = target as HTMLFormElement;
        const action = form.dataset.action;
        switch (action) {
            case 'login': handleLogin(form); break;
            case 'assign-delivery': handleAssignDelivery(form); break;
            case 'save-new-user': handleSaveUser(true, form); break;
            case 'save-user-edit': handleSaveUser(false, form); break;
            case 'save-fuel-entry': handleSaveFuelEntry(form); break;
            case 'complete-delivery': handleCompleteDelivery(form); break;
        }
        return;
    }

    // Input events
    if (e.type === 'input') {
        const input = target as HTMLInputElement;
        
        if (input.closest('#assign-delivery-form')) checkAssignDeliveryForm();
        if (input.closest('#complete-delivery-form')) checkDeliveryCompletionState();
        if (input.closest('#fuel-form')) checkFuelFormValidity();


        const action = input.dataset.action;
        switch(action) {
            case 'admin-search': state.adminSearchQuery = input.value.toLowerCase(); renderAdminView(document.getElementById('view-container')!); break;
            case 'check-customer': {
                const phoneInput = document.getElementById('phone-number') as HTMLInputElement;
                const nameInput = document.getElementById('customer-name') as HTMLInputElement;
                const infoContainer = document.getElementById('customer-info-container')!;
                const infoDiv = document.getElementById('customer-info')!;
                const lastDeliveryInfoDiv = document.getElementById('last-delivery-info')!;

                phoneInput.value = phoneInput.value.replace(/\D/g, '');

                if (phoneInput.value.length === 10) {
                    const existing = customers.find(c => c.phone === `+91${phoneInput.value}`);
                    nameInput.value = existing ? existing.name : '';
                    nameInput.disabled = !!existing;
                    if (!existing) nameInput.focus();

                    if (existing) {
                        infoContainer.style.display = 'flex';
                        infoDiv.innerHTML = `<p><strong>Existing Customer:</strong> ${existing.name}</p>`;

                        const customerDeliveries = deliveries
                            .filter(d => d.customerId === existing.id)
                            .sort((a, b) => (b.completedAt || b.assignedAt).getTime() - (a.completedAt || a.assignedAt).getTime());

                        if (customerDeliveries.length > 0) {
                            const lastDelivery = customerDeliveries[0];
                            const driver = drivers.find(d => d.id === lastDelivery.driverId);
                            const vehicle = vehicles.find(v => v.id === lastDelivery.vehicleId);

                            lastDeliveryInfoDiv.style.display = 'block';
                            lastDeliveryInfoDiv.innerHTML = `
                                <h4>Last Delivery Details</h4>
                                <div class="delivery-details-grid">
                                    <p>${ICONS.date} <strong>Date:</strong> ${lastDelivery.assignedAt.toLocaleDateString()}</p>
                                    <p>${ICONS.status} <strong>Status:</strong> <span class="status status-${lastDelivery.status}">${lastDelivery.status}</span></p>
                                    <p>${ICONS.driver} <strong>Driver:</strong> ${driver?.name || 'N/A'}</p>
                                    <p>${ICONS.vehicle} <strong>Vehicle:</strong> ${vehicle?.name || 'N/A'}</p>
                                    ${lastDelivery.buildingStatus ? `<p>${ICONS.building} <strong>Building:</strong> ${getEnglishBuildingStatus(lastDelivery.buildingStatus)}</p>` : ''}
                                </div>
                                ${lastDelivery.photo ? `<div class="delivery-photo-preview"><img src="${lastDelivery.photo}" alt="Last delivery photo"></div>` : ''}
                            `;
                        } else {
                            lastDeliveryInfoDiv.style.display = 'none';
                            lastDeliveryInfoDiv.innerHTML = '';
                        }
                    } else {
                        infoContainer.style.display = 'none';
                    }
                } else {
                    infoContainer.style.display = 'none';
                    nameInput.value = '';
                    nameInput.disabled = true;
                }
                break;
            }
        }
        return;
    }

    // Change events
    if (e.type === 'change') {
        if (target.closest('#assign-delivery-form')) checkAssignDeliveryForm();
        if (target.closest('#complete-delivery-form')) checkDeliveryCompletionState();
        if (target.closest('#fuel-form')) checkFuelFormValidity();

        if (target.matches('input[type="file"]')) {
            const input = target as HTMLInputElement;
            if (input.id === 'photo-capture' && input.files && input.files[0] && state.selectedDriverDelivery) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const preview = document.getElementById('photo-preview') as HTMLImageElement;
                    preview.src = ev.target?.result as string;
                    preview.style.display = 'block';
                    if (state.selectedDriverDelivery) {
                        state.selectedDriverDelivery.photo = ev.target?.result as string;
                    }

                    const photoButton = document.getElementById('photo-button') as HTMLButtonElement;
                    photoButton.innerHTML = `${ICONS.status} Retake Photo`;
                    photoButton.dataset.action = 'retake-photo';
                    checkDeliveryCompletionState();
                };
                reader.readAsDataURL(input.files[0]);
            }
            if (input.id === 'fuel-photo-capture' && input.files && input.files[0]) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const result = ev.target?.result as string;
                    const preview = document.getElementById('fuel-photo-preview') as HTMLImageElement;
                    preview.src = result;
                    preview.style.display = 'block';
                    state.fuelPhoto = result;

                    const photoButton = document.getElementById('fuel-photo-button') as HTMLButtonElement;
                    photoButton.innerHTML = `${ICONS.status} Retake Photo`;
                    photoButton.dataset.action = 'retake-fuel-photo';
                    checkFuelFormValidity();
                };
                reader.readAsDataURL(input.files[0]);
            }
            return;
        }
    }

    // Click events
    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action')!;
    const params = (actionEl as HTMLElement).dataset;

    switch (action) {
        case 'logout': handleLogout(); break;
        case 'switch-view': handleViewSwitch(params.view as AppView); break;
        case 'select-admin-driver': state.selectedAdminDriverId = parseInt(params.driverId!); render(); break;
        case 'open-delivery': 
            state.selectedDriverDelivery = deliveries.find(d => d.id === parseInt(params.deliveryId!)) || null; 
            if (state.selectedDriverDelivery) {
                state.driverActiveView = 'completeDelivery';
            }
            render(); 
            break;
        case 'close-modal-overlay':
            if (e.target === actionEl) {
                 if (state.editingUser) { state.editingUser = null; render(); }
            }
            break;
        case 'click-input': document.getElementById(params.inputId!)?.click(); break;
        case 'retake-photo': {
            if (!state.selectedDriverDelivery) break;
            state.selectedDriverDelivery.photo = undefined;

            const preview = document.getElementById('photo-preview') as HTMLImageElement;
            preview.src = '';
            preview.style.display = 'none';

            const photoButton = document.getElementById('photo-button') as HTMLButtonElement;
            photoButton.innerHTML = `${ICONS.camera} Take Photo`;
            photoButton.dataset.action = 'click-input';
            
            checkDeliveryCompletionState();
            document.getElementById('photo-capture')?.click();
            break;
        }
        case 'retake-fuel-photo': {
            state.fuelPhoto = null;
            const preview = document.getElementById('fuel-photo-preview') as HTMLImageElement;
            preview.src = '';
            preview.style.display = 'none';
            const photoButton = document.getElementById('fuel-photo-button') as HTMLButtonElement;
            photoButton.innerHTML = `${ICONS.camera} Capture Bill Photo`;
            photoButton.dataset.action = 'click-input';

            checkFuelFormValidity();
            document.getElementById('fuel-photo-capture')?.click();
            break;
        }
        case 'get-location': {
            const locationBtn = actionEl as HTMLButtonElement;
            locationBtn.disabled = true;
            locationBtn.innerHTML = `${ICONS.status} Getting Location...`;

            navigator.geolocation.getCurrentPosition(pos => {
                if (state.selectedDriverDelivery) {
                    state.selectedDriverDelivery.location = pos.coords;
                    document.getElementById('location-info')!.textContent = `Location captured successfully!`;
                    locationBtn.innerHTML = `${ICONS.check} Location Captured`;
                    checkDeliveryCompletionState();
                }
            }, err => {
                alert(`Error: ${err.message}`);
                locationBtn.disabled = false;
                locationBtn.innerHTML = `${ICONS.location} Get Current Location`;
            }, { enableHighAccuracy: true });
            break;
        }
        case 'filter-status': state.adminStatusFilter = params.statusFilter === 'all' ? null : params.statusFilter!; render(); break;
        case 'select-customer': state.selectedAdminCustomer = customers.find(c => c.id === parseInt(params.customerId!)) || null; render(); break;
        case 'select-vehicle-history': state.selectedAdminVehicleId = parseInt(params.vehicleId!); render(); break;
        case 'back-to-vehicle-list': state.selectedAdminVehicleId = null; render(); break;
        case 'add-user': state.editingUser = 'new'; render(); break;
        case 'edit-user': state.editingUser = params.username!; render(); break;
        case 'delete-user': {
            if (confirm(`Are you sure you want to delete the user "${params.username!}"?`)) {
                const user = appUsers.find(u => u.username === params.username!)!;
                appUsers = appUsers.filter(u => u.username !== user.username);
                if (user.role === 'driver') drivers = drivers.filter(d => d.id !== user.id);
                saveState(); render();
            }
            break;
        }
        case 'cancel-edit-user': case 'close-user-modal': state.editingUser = null; render(); break;
        case 'show-fuel-form': state.driverActiveView = 'fuelForm'; render(); break;
        case 'show-delivery-list': 
            navigateToDriverDeliveries();
            break;
    }
}

// --- INITIALIZE APP ---
function initializeApp() {
    loadState();
    const storedUser = sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (storedUser) state.currentUser = JSON.parse(storedUser);
    
    app.addEventListener('click', handleAppEvent);
    app.addEventListener('submit', handleAppEvent);
    app.addEventListener('input', handleAppEvent);
    app.addEventListener('change', handleAppEvent);

    render();
}

initializeApp();
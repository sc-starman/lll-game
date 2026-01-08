import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to the profile page
  redirect('/profile');
}
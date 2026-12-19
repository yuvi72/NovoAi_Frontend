export default function Footer() {
  return (
    <div><footer className="m-4 rounded-lg border border-gray-200 bg-gray-50 shadow-xs dark:border-gray-700 dark:bg-gray-800">
  <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
    <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
      © 2026{" "}
      <a href="https://flowbite.com/" className="hover:underline">
        Flowbite™
      </a>
      . All Rights Reserved.
    </span>
    <ul className="mt-3 flex flex-wrap items-center text-sm font-medium text-gray-500 sm:mt-0 dark:text-gray-400">
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          About
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          Privacy Policy
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          Licensing
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline">
          Contact
        </a>
      </li>
    </ul>
  </div>
</footer>
</div>
  )
}

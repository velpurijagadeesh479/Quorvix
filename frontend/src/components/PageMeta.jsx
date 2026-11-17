import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const pages = {
  "/Quorvix/home": [
    "Quorvix | Digital reading and publishing",
    "Read and manage digital publications in one account.",
  ],
  "/Quorvix/browse": [
    "Browse publications | Quorvix",
    "Browse publications added by the Quorvix editorial team.",
  ],
  "/Quorvix/pricing": [
    "Pricing | Quorvix",
    "Compare Quorvix plans for readers, researchers, and institutions.",
  ],
  "/Quorvix/about": [
    "About | Quorvix",
    "Learn how Quorvix manages digital reading and publishing.",
  ],
  "/Quorvix/contact": [
    "Contact | Quorvix",
    "Contact the Quorvix support team.",
  ],
  "/Quorvix/help": [
    "Help | Quorvix",
    "Find answers about Quorvix accounts, reading, and subscriptions.",
  ],
  "/Quorvix/login": ["Sign in | Quorvix", "Sign in to your Quorvix account."],
  "/Quorvix/register": [
    "Create an account | Quorvix",
    "Create a Quorvix reader account.",
  ],
}

export default function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const fallback = [
      pathname.includes("/admin/")
        ? "Admin | Quorvix"
        : pathname.includes("/user/")
          ? "Account | Quorvix"
          : "Page not found | Quorvix",
      "Quorvix digital reading platform.",
    ]
    const [title, description] = pages[pathname] ?? fallback
    document.title = title
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement("meta")
      tag.name = "description"
      document.head.appendChild(tag)
    }
    tag.content = description
  }, [pathname])

  return null
}

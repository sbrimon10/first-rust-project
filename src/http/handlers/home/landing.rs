use laravel::inertia::{self, Page, props};

/// Home page — landing layout (hero-focused design).
pub async fn show() -> Page {
    inertia::render("Home/Landing", props! {})
}

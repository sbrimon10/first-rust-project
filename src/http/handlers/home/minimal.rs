use laravel::inertia::{self, Page, props};

/// Home page — minimal layout (clean, typography-focused design).
pub async fn show() -> Page {
    inertia::render("Home/Minimal", props! {})
}

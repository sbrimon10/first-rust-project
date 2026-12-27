use laravel::inertia::{self, Page, props};

/// Home page — grid layout (project-focused design).
pub async fn show() -> Page {
    inertia::render("Home/Grid", props! {})
}

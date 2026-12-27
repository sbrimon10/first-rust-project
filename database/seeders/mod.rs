use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Portfolio, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    // Personal portfolio projects for a full stack Laravel developer.
    create!(Portfolio::factory() {
        title: "E-Commerce Platform",
        slug: "e-commerce-platform",
        subtitle: Some("Full stack Laravel & React storefront".to_string()),
        description: "A complete e-commerce platform built with Laravel, featuring product catalog, cart, checkout, and Stripe payments.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    create!(Portfolio::factory() {
        title: "SaaS Dashboard",
        slug: "saas-dashboard",
        subtitle: Some("Multi-tenant SaaS admin dashboard".to_string()),
        description: "A multi-tenant SaaS application with team management, billing, and analytics built on Laravel and Inertia.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    create!(Portfolio::factory() {
        title: "REST API Service",
        slug: "rest-api-service",
        subtitle: Some("High-performance JSON API".to_string()),
        description: "A stateless REST API service with personal access token authentication, rate limiting, and OpenAPI documentation.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    Ok(())
}

use laravel::testing::prelude::*;

use app::models::Portfolio;

#[laravel::test]
async fn the_portfolio_index_displays_published_projects(app: Application) -> laravel::Result<()> {
    laravel::model::create!(Portfolio {
        title: "E-Commerce Platform".to_string(),
        slug: "e-commerce-platform".to_string(),
        subtitle: None,
        description: "A complete e-commerce platform built with Laravel.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    laravel::model::create!(Portfolio {
        title: "SaaS Dashboard".to_string(),
        slug: "saas-dashboard".to_string(),
        subtitle: None,
        description: "A multi-tenant SaaS application built on Laravel.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    app.get("/portfolio")
        .await
        .assert_ok()
        .assert_see("E-Commerce Platform")
        .assert_see("SaaS Dashboard");

    Ok(())
}

#[laravel::test]
async fn the_portfolio_show_page_displays_a_project(app: Application) -> laravel::Result<()> {
    let project = laravel::model::create!(Portfolio {
        title: "REST API Service".to_string(),
        slug: "rest-api-service".to_string(),
        subtitle: None,
        description: "A stateless REST API service.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    app.get(format!("/portfolio/{}", project.slug))
        .await
        .assert_ok()
        .assert_see("REST API Service");

    Ok(())
}

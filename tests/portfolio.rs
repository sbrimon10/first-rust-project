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

#[laravel::test]
async fn the_portfolio_create_page_requires_authentication(app: Application) {
    app.get("/portfolio/create").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn users_can_create_portfolio_project(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "Test User"),
            ("email", "test@example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    let login_response = app
        .post("/login")
        .form([("email", "test@example.com"), ("password", "password")])
        .await;

    let create_response = app
        .post("/portfolio")
        .with_cookies_from(&login_response)
        .form([
            ("title", "New Project"),
            ("slug", "new-project"),
            ("description", "A new portfolio project."),
            ("published", "true"),
        ])
        .await;

    create_response.assert_redirect_to("/portfolio");

    app.get("/portfolio")
        .with_cookies_from(&create_response)
        .await
        .assert_ok()
        .assert_see("New Project");

    Ok(())
}

#[laravel::test]
async fn users_can_update_portfolio_project(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "Test User"),
            ("email", "test@example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    let login_response = app
        .post("/login")
        .form([("email", "test@example.com"), ("password", "password")])
        .await;

    let project = laravel::model::create!(Portfolio {
        title: "Original Title".to_string(),
        slug: "original-title".to_string(),
        subtitle: None,
        description: "Original description.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    let update_response = app
        .patch(format!("/portfolio/{}", project.id))
        .with_cookies_from(&login_response)
        .form([
            ("title", "Updated Title"),
            ("slug", "updated-title"),
            ("description", "Updated description."),
            ("published", "true"),
        ])
        .await;

    update_response.assert_redirect_to("/portfolio");

    app.get("/portfolio")
        .with_cookies_from(&update_response)
        .await
        .assert_ok()
        .assert_see("Updated Title");

    Ok(())
}

#[laravel::test]
async fn users_can_delete_portfolio_project(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "Test User"),
            ("email", "test@example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    let login_response = app
        .post("/login")
        .form([("email", "test@example.com"), ("password", "password")])
        .await;

    let project = laravel::model::create!(Portfolio {
        title: "To Delete".to_string(),
        slug: "to-delete".to_string(),
        subtitle: None,
        description: "This will be deleted.".to_string(),
        body: None,
        image_url: None,
        published: true,
    })
    .await?;

    let delete_response = app
        .delete(format!("/portfolio/{}", project.id))
        .with_cookies_from(&login_response)
        .await;

    delete_response.assert_redirect_to("/portfolio");

    app.get("/portfolio")
        .with_cookies_from(&delete_response)
        .await
        .assert_ok()
        .assert_dont_see("To Delete");

    Ok(())
}

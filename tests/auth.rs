use laravel::testing::prelude::*;

#[laravel::test]
async fn the_login_page_renders(app: Application) {
    app.get("/login").await.assert_ok();
}

#[laravel::test]
async fn users_can_register(app: Application) {
    let response = app
        .post("/register")
        .form([
            ("name", "Test User"),
            ("email", "test@example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    response.assert_redirect_to("/dashboard");

    app.get("/dashboard")
        .with_cookies_from(&response)
        .await
        .assert_ok()
        .assert_authenticated();
}

#[laravel::test]
async fn users_can_log_in(app: Application) {
    app.post("/register")
        .form([
            ("name", "Test User"),
            ("email", "test@example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    let response = app
        .post("/login")
        .form([("email", "test@example.com"), ("password", "password")])
        .await;

    response.assert_redirect_to("/dashboard").assert_authenticated();

    app.get("/dashboard")
        .with_cookies_from(&response)
        .await
        .assert_ok();
}

#[laravel::test]
async fn the_dashboard_requires_authentication(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");
}

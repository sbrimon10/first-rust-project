use laravel::auth::Auth;
use laravel::prelude::*;

use crate::models::{Portfolio, User};

/// Delete a portfolio project (admin).
pub async fn destroy(
    _auth: Auth<User>,
    portfolio: Portfolio,
) -> laravel::Result<Redirect> {
    portfolio.delete().await?;

    Ok(Redirect::to("/portfolio").with("status", "Portfolio project deleted."))
}

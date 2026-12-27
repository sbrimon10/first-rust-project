use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model(route_key = "slug")]
pub struct Portfolio {
    pub id: u64,
    pub title: String,
    pub slug: String,
    pub subtitle: Option<String>,
    pub description: String,
    pub body: Option<String>,
    pub image_url: Option<String>,
    pub published: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Portfolio)]
pub struct PortfolioFactory;

impl PortfolioFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Portfolio> {
        create!(Portfolio {
            title: fake.word(),
            slug: fake.word(),
            subtitle: None,
            description: fake.sentence(),
            body: None,
            image_url: None,
            published: true,
        })
    }
}

use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("portfolios", |table| {
            table.id();
            table.string("title");
            table.string("slug").unique();
            table.string("subtitle").nullable();
            table.text("description");
            table.text("body").nullable();
            table.string("image_url").nullable();
            table.boolean("published").default(true);
            table.timestamps();
        })
        .await
}

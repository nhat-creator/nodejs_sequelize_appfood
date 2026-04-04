# nodejs_sequelize_appfood

Backend

## API Endpoints

### Likes (`/likes`)

| Method | Endpoint                | Mô tả                            |
| ------ | ----------------------- | -------------------------------- |
| PATCH  | `/likes?userId=&resId=` | Toggle like/unlike nhà hàng      |
| GET    | `/likes/res/:resId`     | Lấy danh sách like theo nhà hàng |
| GET    | `/likes/user/:userId`   | Lấy danh sách like theo user     |

### Rates (`/rates`)

| Method | Endpoint              | Mô tả                                                      |
| ------ | --------------------- | ---------------------------------------------------------- |
| POST   | `/rates`              | Thêm đánh giá nhà hàng (body: `userId`, `resId`, `amount`) |
| GET    | `/rates/res/:resId`   | Lấy danh sách đánh giá theo nhà hàng                       |
| GET    | `/rates/user/:userId` | Lấy danh sách đánh giá theo user                           |

### Orders (`/orders`)

| Method | Endpoint  | Mô tả                                                            |
| ------ | --------- | ---------------------------------------------------------------- |
| POST   | `/orders` | Đặt món (body: `userId`, `foodId`, `amount`, `code`, `arrSubId`) |

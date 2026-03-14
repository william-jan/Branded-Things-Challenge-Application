[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=23058490&assignment_repo_type=AssignmentRepo)
# P2-Challenge-2 (Client Side)

> Tuliskan API Docs kamu di sini
## 1. POST /apis/auth/login
Request Body
- Method: POST
- Body: 
```json
{
  "email": "{email}",
  "password": "{password}"
}
```
### Response (200 - OK)
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": 1,
            "username": "andi_prasetyo",
            "email": "andi.prasetyo@gmail.com",
            "role": "Admin",
            "phoneNumber": "+6281234567890",
            "address": "Jl. Sudirman No. 45, Menteng, Jakarta Pusat, DKI Jakarta 10310",
            "createdAt": "2025-10-07T07:41:23.031Z",
            "updatedAt": "2025-10-07T07:41:23.032Z"
        },
        "token": "{access_token}"
    }
}
```

### Response (401 - Unauthorized)
```json
{
    "success": false,
    "message": "Invalid email or password",
    "data": {
        "message": "Invalid email or password"
    }
}
```

## 2. GET /apis/products/products

Example Request:
GET /apis/pub/products/products?limit=4&page=1

### Response (200 - OK)
```json
{
    "success": true,
    "message": "Products retrieved successfully",
    "data": [
        {
            "id": 246,
            "name": "Talon Cargo Wide",
            "description": "Dirancang untuk medan harian, Talon hadir sebagai celana kargo yang siap dipakai di mana saja ,mulai dari jalanan kota, tempat kerja, hingga petualangan outdoor. Kombinasi fungsi militer klasik dan detail modern menjadikannya pilihan ideal buat kamu yang butuh ruang, gerak, dan gaya sekaligus.",
            "price": 150000,
            "stock": 5,
            "imgUrl": "https://houseofsmith.co.id/wp-content/uploads/2025/03/Talon-Cargo-Wide-Pants-768x768.jpg",
            "categoryId": 3,
            "authorId": 1,
            "createdAt": "2026-03-14T05:06:58.209Z",
            "updatedAt": "2026-03-14T05:06:58.209Z",
            "category": {
                "id": 3,
                "name": "Clothing"
            },
            "author": {
                "id": 1,
                "username": "andi_prasetyo",
                "email": "andi.prasetyo@gmail.com"
            }
        },
        {
            "id": 245,
            "name": "Yugioh Dogmatika Nexus",
            "description": "Dogmatika Archtype",
            "price": 50000,
            "stock": 3,
            "imgUrl": "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/e8445259-8599-4d57-a0f9-1fb6161fa7a4/dkdfkbf-36230539-80c0-4eab-8da3-a7aba93e0cf3.png/v1/fit/w_813,h_1209/dogmatika_nexus_by_korotime_dkdfkbf-414w-2x.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTIwOSIsInBhdGgiOiIvZi9lODQ0NTI1OS04NTk5LTRkNTctYTBmOS0xZmI2MTYxZmE3YTQvZGtkZmtiZi0zNjIzMDUzOS04MGMwLTRlYWItOGRhMy1hN2FiYTkzZTBjZjMucG5nIiwid2lkdGgiOiI8PTgxMyJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.8SK5tzeSk6WbL93yZc_kD6NveO3HUJTlMk10N9A_UtE",
            "categoryId": 11,
            "authorId": 1,
            "createdAt": "2026-03-13T18:05:47.523Z",
            "updatedAt": "2026-03-13T18:05:47.523Z",
            "category": {
                "id": 11,
                "name": "Toys & Games"
            },
            "author": {
                "id": 1,
                "username": "andi_prasetyo",
                "email": "andi.prasetyo@gmail.com"
            }
        },
        {
            "id": 244,
            "name": "Yugioh Card Ash Blossom",
            "description": "For negating many things",
            "price": 100000,
            "stock": 1,
            "imgUrl": "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/4aca4ff1-9874-43d1-be38-60747e56cbd3/dk4k7db-5ed418d9-4e8f-4617-8467-985ec716f373.png/v1/fit/w_813,h_1185,q_70,strp/ash_blossom__joyous_spring_2nd_vn_by_fudoyuseivn_dk4k7db-414w-2x.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTE4NSIsInBhdGgiOiIvZi80YWNhNGZmMS05ODc0LTQzZDEtYmUzOC02MDc0N2U1NmNiZDMvZGs0azdkYi01ZWQ0MThkOS00ZThmLTQ2MTctODQ2Ny05ODVlYzcxNmYzNzMucG5nIiwid2lkdGgiOiI8PTgxMyJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.fAhc3x5m-SU1GmfWnC3SUj-MhbuWfrALfA5VJtTy5no",
            "categoryId": 11,
            "authorId": 1,
            "createdAt": "2026-03-13T18:02:34.053Z",
            "updatedAt": "2026-03-13T18:06:10.938Z",
            "category": {
                "id": 11,
                "name": "Toys & Games"
            },
            "author": {
                "id": 1,
                "username": "andi_prasetyo",
                "email": "andi.prasetyo@gmail.com"
            }
        },
        {
            "id": 240,
            "name": "tes air jordan 1 high og bredhehehe",
            "description": "air jordan 1 high og bred air jordan 1 high og bred air jordan 1 high og bred",
            "price": 25252131,
            "stock": 25,
            "imgUrl": "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//108/MTA-37145988/nike_nike_air_jordan_1_retro_high_og_patent_bred_full01_x8z4t92.jpg",
            "categoryId": 22,
            "authorId": 1,
            "createdAt": "2026-03-13T03:02:17.082Z",
            "updatedAt": "2026-03-13T18:15:16.544Z",
            "category": {
                "id": 22,
                "name": "Movies & TV Shows"
            },
            "author": {
                "id": 1,
                "username": "andi_prasetyo",
                "email": "andi.prasetyo@gmail.com"
            }
        }
    ],
    "meta": {
        "page": 1,
        "limit": 4,
        "total": 24,
        "totalPages": 6,
        "hasNext": true,
        "hasPrev": false
    }
}
```

Example Request:
GET /apis/pub/products/products?limit=3&page=1
### Response(400 - Bad Request)
```json
{
    "success": false,
    "message": "Limit must be at least 4",
    "data": {
        "message": "Limit must be at least 4",
        "code": "VALIDATION_ERROR",
        "details": [
            {
                "path": "limit",
                "message": "Limit must be at least 4",
                "code": "too_small"
            }
        ]
    }
}
```

## 3. GET /apis/pub/products/products/{id}
Example Request:
GET /apis/pub/products/products/240
### Response (200 - OK)
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": 240,
    "name": "tes air jordan 1 high og bredehehe",
    "description": "air jordan 1 high og bred air jordan 1 high og bred air jordan 1 high og bred",
    "price": 25252131,
    "stock": 25,
    "imgUrl": "https://www.static-src.com/...",
    "categoryId": 22,
    "authorId": 1,
    "createdAt": "2026-03-13T03:02:17.082Z",
    "updatedAt": "2026-03-13T18:15:16.544Z",
    "category": {
      "id": 22,
      "name": "Movies & TV Shows"
    },
    "author": {
      "id": 1,
      "username": "andi_prasetyo",
      "email": "andi.prasetyo@gmail.com"
    }
  }
}
```

Example Request:
GET /apis/pub/products/products/220
### Response (404 - Not Found)
```json
{
    "success": false,
    "message": "Product with ID 220 not found",
    "data": {
        "message": "Product with ID 220 not found"
    }
}
```

## 4. POST /apis/cms/products/products
Request Body
- Method: POST
- Body: 
```json
{
  "name": "Talon Cargo Wide",
  "description": "Dirancang untuk medan harian, Talon hadir sebagai celana kargo yang siap dipakai di mana saja ,mulai dari jalanan kota, tempat kerja, hingga petualangan outdoor. Kombinasi fungsi militer klasik dan detail modern menjadikannya pilihan ideal buat kamu yang butuh ruang, gerak, dan gaya sekaligus.",
  "price": 150000,
  "stock": 5,
  "imgUrl": "https://houseofsmith.co.id/wp-content/uploads/2025/03/Talon-Cargo-Wide-Pants-768x768.jpg",
  "categoryId": 3,
}
```

Example Request:
POST /apis/cms/products/products
### Response (201 - Created)
```json
{
  {
    "success": true,
    "message": "Product created successfully",
    "data": {
        "id": 247,
        "name": "Talon Cargo Wide",
        "description": "Dirancang untuk medan harian, Talon hadir sebagai celana kargo yang siap dipakai di mana saja ,mulai dari jalanan kota, tempat kerja, hingga petualangan outdoor. Kombinasi fungsi militer klasik dan detail modern menjadikannya pilihan ideal buat kamu yang butuh ruang, gerak, dan gaya sekaligus.",
        "price": 150000,
        "stock": 5,
        "imgUrl": "https://houseofsmith.co.id/wp-content/uploads/2025/03/Talon-Cargo-Wide-Pants-768x768.jpg",
        "categoryId": 3,
        "authorId": 1,
        "createdAt": "2026-03-14T05:35:00.129Z",
        "updatedAt": "2026-03-14T05:35:00.129Z",
        "category": {
            "id": 3,
            "name": "Clothing"
        },
        "author": {
            "id": 1,
            "username": "andi_prasetyo",
            "email": "andi.prasetyo@gmail.com"
        }
    }
}
}
```

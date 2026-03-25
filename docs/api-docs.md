openapi: 3.0.0
info:
  title: Task Management API
  version: 1.0.0
  description: API for managing to-do tasks.

servers:
  - url: http://localhost:5001/api
    description: Máy chủ phát triển local

paths:
  /tasks:
    get:
      summary: Lấy danh sách nhiệm vụ
      parameters:
        - in: query
          name: priority
          schema:
            type: string
        - in: query
          name: status
          schema:
            type: string
        - in: query
          name: sortBy
          schema:
            type: string
        - in: query
          name: sortOrder
          schema:
            type: string
      responses:
        '200':
          description: Danh sách task trả về thành công
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Task'
    post:
      summary: Tạo mới nhiệm vụ
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/TaskInput'
      responses:
        '201':
          description: Task mới được tạo
        '400':
          description: Tiêu đề bị thiếu

  /tasks/{id}:
    get:
      summary: Lấy task theo ID
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: Task tìm thấy
        '404':
          description: Không tìm thấy task
    put:
      summary: Cập nhật task
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                title:
                  type: string
                description:
                  type: string
                priority:
                  type: string
                dueDate:
                  type: string
                completedAt:
                  type: string
      responses:
        '200':
          description: Task cập nhật
        '400':
          description: Lỗi logic
        '404':
          description: Không tìm thấy
    delete:
      summary: Xóa task
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
      responses:
        '204':
          description: Xóa thành công
        '404':
          description: Không tìm thấy

components:
  schemas:
    TaskInput:
      type: object
      required:
        - title
      properties:
        title:
          type: string
        description:
          type: string
        priority:
          type: string
          default: Medium
        dueDate:
          type: string

    Task:
      allOf:
        - $ref: '#/components/schemas/TaskInput'
        - type: object
          properties:
            id:
              type: integer
            completedAt:
              type: string
              nullable: true
            createdAt:
              type: string
            updatedAt:
              type: string

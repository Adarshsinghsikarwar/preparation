1. client : customers starts to pay
2. Server : Forward request to Razorpay
3. create new order in Razorpay
4. Server : create a entry in the database with status created
5. Razorpay window open at client side
6. user add card / upi details.
7. authorises payment
8. capture payment
9. send response to server with payment status
10. recieve the data razorpay
11. status of payment
12. update the database with payment status

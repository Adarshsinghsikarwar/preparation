# AWS Auto Scaling Group (ASG) — Important Terms

| Term | Simple Hinglish Meaning |
|---|---|
| **Auto Scaling Group (ASG)** | EC2 instances ka group jo automatically **add/remove** kar sakta hai. |
| **Launch Template** | New EC2 create karne ka **blueprint** — AMI, instance type, security group, etc. |
| **AMI** | EC2 ka **OS + basic configuration ka image/template**. |
| **Instance Type** | EC2 ki power — CPU, RAM, network etc. |
| **Min Capacity** | Minimum kitne instances **hamesha running** hone chahiye. |
| **Max Capacity** | Maximum kitne instances tak ASG **scale out** kar sakta hai. |
| **Desired Capacity** | Normally kitne instances **run karne hain**. |
| **Scale Out** | Load badha → **instances add** karo. |
| **Scale In** | Load kam hua → **instances remove** karo. |
| **Scaling Policy** | Decide karti hai **kab scale in/out karna hai**. |
| **Target Tracking** | Example: CPU ko **50% ke around maintain** karo. |
| **Step Scaling** | Load ke according different number of instances add/remove karo. |
| **Scheduled Scaling** | Fixed time par scaling. Example: 9 AM → 5 instances. |
| **Predictive Scaling** | Historical traffic dekhkar AWS **future capacity predict** karta hai. |
| **CloudWatch Alarm** | Metric threshold cross hone par action trigger karta hai. |
| **Metric** | CPU utilization, request count, network traffic etc. |
| **Health Check** | Check karta hai ki EC2 **healthy hai ya nahi**. |
| **Health Check Grace Period** | New instance ko healthy hone ke liye kuch **time diya jata hai**. |
| **Replacement** | Unhealthy instance ko terminate karke **new instance create** karna. |
| **Availability Zone (AZ)** | Different zones mein instances distribute karke **high availability** provide karna. |
| **Load Balancer (ALB)** | Traffic ko multiple EC2 instances mein **distribute** karta hai. |
| **Target Group** | Load balancer ke peeche running EC2 instances ka **group**. |
| **Instance Refresh** | Existing instances ko **new configuration** ke according replace karna. |
| **Cooldown** | Scaling action ke baad thoda **wait time**. |
| **Lifecycle Hook** | Instance launch/terminate ke time **custom action** perform karne ka option. |
| **Termination Policy** | Decide karta hai ki scale-in ke time **kaunsa instance terminate** hoga. |
| **Warm Pool** | Pre-initialized instances rakhta hai taaki scaling **faster** ho. |

## Important Flow

```text
User Traffic
     ↓
    ALB
     ↓
    ASG
     ↓
EC2  EC2  EC2
variable "aws_region" {
  description = "AWS region where the frontend resources are deployed."
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Project name used as a resource prefix."
  type        = string
  default     = "shortrace-shortener"
}

variable "environment" {
  description = "Deployment environment."
  type        = string
  default     = "prod"
}

variable "bucket_suffix" {
  description = "Suffix used to keep the S3 bucket globally unique."
  type        = string
  default     = "260317865143"
}

variable "price_class" {
  description = "CloudFront price class."
  type        = string
  default     = "PriceClass_100"
}

variable "common_tags" {
  description = "Common tags applied to resources."
  type        = map(string)
  default = {
    Project   = "shortrace"
    Module    = "shortener-frontend"
    ManagedBy = "terraform"
  }
}


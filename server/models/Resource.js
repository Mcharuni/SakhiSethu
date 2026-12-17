const mongoose = require('mongoose');

const isValidHttpUrl = (value) => {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [160, 'Title cannot exceed 160 characters']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Rights', 'Scheme', 'Helpline', 'Organization'],
        message: 'Category must be one of Rights, Scheme, Helpline, or Organization'
      }
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters']
    },
    contactNumber: {
      type: String,
      trim: true,
      default: '',
      maxlength: [40, 'Contact number cannot exceed 40 characters']
    },
    websiteLink: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: isValidHttpUrl,
        message: 'Website Link must be a valid URL starting with http:// or https://'
      }
    },
    dateAdded: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.models.Resource || mongoose.model('Resource', resourceSchema);

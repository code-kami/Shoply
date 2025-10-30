import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    type: String
  },
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  ancestors: [{
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true
    }
  }]
}, {
  timestamps: true
})

// Create slug from name before saving
categorySchema.pre('save', function(next) {
  if (!this.isModified('name')) {
    return next()
  }
  this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  next()
})

// Method to get full path of category including ancestors
categorySchema.methods.getPath = function() {
  return [...this.ancestors.map(a => a.name), this.name].join(' > ')
}

// Method to get category tree for hierarchical display
categorySchema.statics.getTree = async function() {
  const categories = await this.find({}).lean()
  const tree = []
  const map = {}

  // Create map of categories by id
  categories.forEach(cat => {
    map[cat._id] = { ...cat, children: [] }
  })

  // Build tree structure
  categories.forEach(cat => {
    if (cat.parent) {
      map[cat.parent].children.push(map[cat._id])
    } else {
      tree.push(map[cat._id])
    }
  })

  return tree
}

const Category = mongoose.model('Category', categorySchema)

export default Category
<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="800px"
    @close="close"
  >
    <el-descriptions
      ref="form"
      class="margin-top"
      title="房源信息"
      :column="3"
      border
      :model="form"
    >
      <template slot="extra">
        <el-button type="primary" size="small" @click="confirm">
          通过审核
        </el-button>
      </template>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-document"></i>
          项目信息
        </template>
        {{ form.realEstate.projectName }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-collection-tag"></i>
          房源类型
        </template>
        {{ form.realEstate.estateType }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-c-scale-to-original"></i>
          地产信息
        </template>
        {{ form.realEstate.estateName }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-office-building"></i>
          楼栋
        </template>
        {{ form.realEstate.building }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-school"></i>
          单元
        </template>
        {{ form.realEstate.unit }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-house"></i>
          房间号
        </template>
        <el-tag size="small">{{ form.realEstate.num }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-location-outline"></i>
          地址
        </template>
        {{ form.realEstate.address }}
      </el-descriptions-item>
    </el-descriptions>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">关 闭</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { reviewRealEstate } from '@/api/house'

  export default {
    name: 'BindEdit',
    data() {
      return {
        form: {
          realEstate: {
            projectName: '',
            estateName: '',
            estateType: '',
            address: '',
            building: 0,
            unit: 0,
            num: 0,
          },
        },
        title: '',
        dialogFormVisible: false,
      }
    },
    created() {},
    methods: {
      formatDate(date) {
        let y = date.getFullYear()
        let m = date.getMonth() + 1
        m = m < 10 ? '0' + m : m
        let d = date.getDate()
        d = d < 10 ? '0' + d : d
        return y + '-' + m + '-' + d
      },
      showEdit(row) {
        if (!row) {
          this.title = '添加'
        } else {
          this.title = '审核表单'
          console.log(row)
          this.form = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
        this.$emit('fetch-data')
      },
      async confirm() {
        const form = this.form.realEstateReview
        delete form.reviewId
        form.reviewStatus = '2'
        const reviewTime = new Date()
        // form.reviewTime = this.formatDate(reviewTime)
        form.reviewTime = reviewTime
        const { msg } = await reviewRealEstate(form)
        //   this.$baseMessage(msg, 'success')
        this.dialogFormVisible = false
        this.$emit('fetch-data')
        //   this.form = this.$options.data().form
      },
    },
  }
</script>

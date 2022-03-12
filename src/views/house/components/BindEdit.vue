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
    <el-input
      v-model="textarea"
      type="textarea"
      :rows="2"
      placeholder="请输入备注"
      required
    >
      >
    </el-input>
    <div slot="footer" class="dialog-footer">
      <el-button type="danger" size="small" @click="confirm(true)">
        不通过审核
      </el-button>
      <el-button type="primary" size="small" @click="confirm(false)">
        通过审核
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { reviewRealEstate } from '@/api/house'
  import { parseTime } from '@/utils/index'

  export default {
    name: 'BindEdit',
    data() {
      return {
        textarea: '通过审核',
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
      async confirm(value) {
        const form = this.form.realEstateReview
        form.evaluate = this.textarea
        form.userId = this.form.userInfo.userId
        value ? (form.reviewStatus = 3) : (form.reviewStatus = 2)
        const time = new Date()
        form.reviewTime = parseTime(time)
        console.log(JSON.stringify(form))
        const { data } = await reviewRealEstate(form)
        //   this.$baseMessage(msg, 'success')
        console.log(data)
        if (data.status === 0) {
          this.dialogFormVisible = false
          this.$emit('fetch-data')
        } else {
          this.$baseMessage(data.message, 'error')
        }

        //   this.form = this.$options.data().form
      },
    },
  }
</script>

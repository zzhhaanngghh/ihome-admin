<template>
  <div class="container">
    <el-card shadow="hover" class="card">
      <el-divider content-position="left">地产户型标签</el-divider>
      <el-tag
        v-for="tag in dynamicTags"
        :key="tag.constantId"
        closable
        :disable-transitions="false"
        @close="handleClose(tag)"
      >
        {{ tag.constantValue }}
      </el-tag>
      <el-input
        v-if="inputVisible"
        ref="saveTagInput"
        v-model="inputValue"
        class="input-new-tag"
        size="small"
        @keyup.enter.native="handleInputConfirm"
        @blur="handleInputConfirm"
      ></el-input>
      <el-button v-else class="button-new-tag" size="small" @click="showInput">
        + 新建户型标签
      </el-button>
    </el-card>
    <el-card shadow="hover" class="card">
      <el-divider content-position="left">地产信息标签</el-divider>
      <el-tag
        v-for="tag in dynamicTags1"
        :key="tag.constantId"
        type="success"
        closable
        :disable-transitions="false"
        @close="handleClose(tag)"
      >
        {{ tag.constantValue }}
      </el-tag>
      <el-input
        v-if="inputVisible1"
        ref="saveTagInput1"
        v-model="inputValue1"
        class="input-new-tag"
        size="small"
        @keyup.enter.native="handleInputConfirm1"
        @blur="handleInputConfirm1"
      ></el-input>
      <el-button v-else class="button-new-tag" size="small" @click="showInput1">
        + 新建信息标签
      </el-button>
    </el-card>
  </div>
</template>

<script>
  import { getByType, addConstant } from '@/api/tag'
  import { uuid } from '@/utils/index'
  export default {
    name: 'WishWanted',
    data() {
      return {
        dynamicTags: [],
        inputVisible: false,
        inputValue: '',
        dynamicTags1: [],
        inputVisible1: false,
        inputValue1: '',
      }
    },
    created() {
      this.fetchData()
      this.fetchData1()
    },
    methods: {
      handleClose(tag) {
        this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1)
      },

      showInput() {
        this.inputVisible = true
        this.$nextTick((_) => {
          this.$refs.saveTagInput.$refs.input.focus()
        })
      },

      handleInputConfirm() {
        let inputValue = this.inputValue
        if (inputValue) {
          this.addData(inputValue)
        }
        this.inputVisible = false
        this.inputValue = ''
      },
      handleClose1(tag) {
        this.dynamicTags1.splice(this.dynamicTags1.indexOf(tag), 1)
      },

      showInput1() {
        this.inputVisible1 = true
        this.$nextTick((_) => {
          this.$refs.saveTagInput1.$refs.input.focus()
        })
      },

      handleInputConfirm1() {
        let inputValue = this.inputValue1
        if (inputValue) {
          this.addData1(inputValue)
        }
        this.inputVisible1 = false
        this.inputValue1 = ''
      },
      async fetchData() {
        let pushData = {}
        pushData.type = 2
        const { data } = await getByType(pushData)
        this.dynamicTags = data.body
        console.log(data.body)
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
      async addData(inputValue) {
        let item = {}
        item.constantType = 2
        item.constantId = uuid(32)
        item.constantValue = inputValue
        const { data } = await addConstant(item)
        if (data.message == '成功') {
          this.$baseNotify('创建成功', '成功', 'success', 'top-right')
          this.fetchData()
        }
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
      async fetchData1() {
        let pushData = {}
        pushData.type = 4
        const { data } = await getByType(pushData)
        this.dynamicTags1 = data.body
        console.log(data.body)
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
      async addData1(inputValue) {
        let item = {}
        item.constantType = 4
        item.constantId = uuid(32)
        item.constantValue = inputValue
        const { data } = await addConstant(item)
        if (data.message == '成功') {
          this.$baseNotify('创建成功', '成功', 'success', 'top-right')
          this.fetchData1()
        }
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .card {
    border: 2rpx solid #efefef;
    border-radius: 20rpx;
  }
  .el-tag + .el-tag {
    margin-left: 10px;
  }
  .button-new-tag {
    margin-left: 10px;
    height: 32px;
    line-height: 30px;
    padding-top: 0;
    padding-bottom: 0;
  }
  .input-new-tag {
    width: 90px;
    margin-left: 10px;
    vertical-align: bottom;
  }
</style>
